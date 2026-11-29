import { Resend } from "resend";
import nodemailer, { type Transporter } from "nodemailer";
import { render } from "@react-email/components";
import type { ReactElement } from "react";
import { LeadConfirmation } from "@/emails/LeadConfirmation";
import { AdminAlert } from "@/emails/AdminAlert";
import type { Lead } from "@/payload-types";
import { readFileSync } from "fs";
import path from "path";
import { PurchaseConfirmation } from "@/emails/PurchaseConfirmation";
import type { Order } from "@/payload-types";

const RESEND_FROM_ADDRESS = "Scalwise Media <hello@mail.scalwise.online>";
const AI_CASHFLOW_PDF_PATH = path.join(
  process.cwd(),
  "private/ai-cashflow/AI-Cashflow-Expanded-Edition.pdf",
);
const SITE_URL = "https://scalwise.online";

// Two ways to send, picked by env vars:
// 1. SMTP (preferred): your own mailbox, e.g. Hostinger. Set SMTP_HOST, SMTP_PORT,
//    SMTP_USER and SMTP_PASS. Emails are sent from SMTP_USER.
// 2. Resend: set RESEND_API_KEY (must start with "re_").
// With neither, emails are skipped (leads are still saved in the admin).
type MailAttachment = { filename: string; content: Buffer; contentType: string };
type MailInput = {
  to: string;
  subject: string;
  react?: ReactElement;
  text?: string;
  replyTo?: string;
  attachments?: MailAttachment[];
};

let cachedSmtp: Transporter | null | undefined;
function getSmtpTransport(): Transporter | null {
  if (cachedSmtp !== undefined) return cachedSmtp;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    cachedSmtp = null;
    return null;
  }
  const port = Number(SMTP_PORT || 465);
  cachedSmtp = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return cachedSmtp;
}

let cachedResend: Resend | null | undefined;
function getResendClient(): Resend | null {
  if (cachedResend !== undefined) return cachedResend;
  const key = process.env.RESEND_API_KEY;
  cachedResend = key && key.startsWith("re_") ? new Resend(key) : null;
  return cachedResend;
}

/** Sends one email. Returns an error message on failure, or null on success. */
async function sendMail(mail: MailInput): Promise<string | null> {
  const smtp = getSmtpTransport();
  if (smtp) {
    try {
      const html = mail.react ? await render(mail.react) : undefined;
      await smtp.sendMail({
        from: `Scalwise Media <${process.env.SMTP_USER}>`,
        to: mail.to,
        replyTo: mail.replyTo,
        subject: mail.subject,
        html,
        text: mail.text,
        attachments: mail.attachments,
      });
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : String(err);
    }
  }

  const resend = getResendClient();
  if (resend) {
    const base = {
      from: RESEND_FROM_ADDRESS,
      to: mail.to,
      subject: mail.subject,
      replyTo: mail.replyTo,
      attachments: mail.attachments,
    };
    const { error } = mail.react
      ? await resend.emails.send({ ...base, react: mail.react })
      : await resend.emails.send({ ...base, text: mail.text ?? "" });
    return error ? error.message : null;
  }

  return "no email provider configured (set SMTP_* or RESEND_API_KEY)";
}

export async function sendLeadConfirmation(lead: Lead): Promise<void> {
  const error = await sendMail({
    to: lead.email,
    subject: "We've got your message",
    react: LeadConfirmation({ name: lead.name }),
  });
  if (error) {
    console.error("[email] Failed to send lead confirmation:", error);
  }
}

export async function sendAdminAlert(lead: Lead): Promise<void> {
  const adminEmail = process.env.ADMIN_ALERT_EMAIL;
  if (!adminEmail) {
    console.error("[email] ADMIN_ALERT_EMAIL not set, skipping admin alert");
    return;
  }
  const planMatch = lead.message?.match(/^Interested plan: (.+)$/m);
  const error = await sendMail({
    to: adminEmail,
    replyTo: lead.email,
    subject: planMatch
      ? `New enquiry (${planMatch[1]}): ${lead.name}`
      : `New enquiry: ${lead.name}`,
    react: AdminAlert({
      lead,
      adminUrl: `https://scalwise.online/admin/collections/leads/${lead.id}`,
    }),
  });
  if (error) {
    console.error("[email] Failed to send admin alert:", error);
  }
}

// A paid order that never reached its buyer must be visible without tailing
// container logs, so every failure path in sendPurchaseConfirmation (and the
// webhook's order-recording step) routes through here. Plain text on purpose —
// this is an internal ops ping, not a buyer-facing email. Never throws: callers
// are already handling a failure when they call it.
export async function sendOrderDeliveryAlert(details: {
  reason: string;
  orderId?: number | null;
  razorpayPaymentId?: string | null;
}): Promise<void> {
  try {
    const adminEmail = process.env.ADMIN_ALERT_EMAIL;
    if (!adminEmail) {
      console.error("[email] ADMIN_ALERT_EMAIL not set, skipping order delivery alert");
      return;
    }
    const error = await sendMail({
      to: adminEmail,
      subject: "AI Cashflow order needs manual delivery",
      text: [
        details.reason,
        `Order ID: ${details.orderId ?? "not recorded"}`,
        `Razorpay payment ID: ${details.razorpayPaymentId ?? "unknown"}`,
        "Check /admin/collections/orders and deliver the ebook by hand if needed.",
      ].join("\n"),
    });
    if (error) {
      console.error("[email] Failed to send order delivery alert:", error);
    }
  } catch (err) {
    console.error("[email] Failed to send order delivery alert:", err);
  }
}

export async function sendPurchaseConfirmation(order: Order, token: string): Promise<void> {
  if (!order.buyerEmail) {
    console.error("[email] Order has no buyerEmail, skipping purchase confirmation:", order.id);
    return;
  }

  let alertReason: string | null = null;

  // An unreadable PDF must not swallow the whole email — the success-page link in
  // it still gets the buyer to the download route, which is better than nothing.
  let attachments: MailAttachment[] | undefined;
  try {
    attachments = [
      {
        filename: "AI-Cashflow.pdf",
        content: readFileSync(AI_CASHFLOW_PDF_PATH),
        contentType: "application/pdf",
      },
    ];
  } catch (err) {
    console.error("[email] Failed to read the AI Cashflow PDF, sending link only:", err);
    alertReason =
      "The AI Cashflow PDF could not be read from disk; the buyer was sent a link-only email.";
  }

  const successUrl = `${SITE_URL}/products/ai-cashflow/success?token=${token}`;
  try {
    const error = await sendMail({
      to: order.buyerEmail,
      subject: "Your AI Cashflow ebook is here",
      react: PurchaseConfirmation({ successUrl }),
      attachments,
    });
    if (error) {
      console.error("[email] Failed to send purchase confirmation:", error);
      alertReason = "The purchase confirmation email was rejected by the mail server.";
    }
  } catch (err) {
    console.error("[email] Failed to send purchase confirmation:", err);
    alertReason = "The purchase confirmation email threw while sending.";
  }

  if (alertReason) {
    await sendOrderDeliveryAlert({
      reason: alertReason,
      orderId: order.id,
      razorpayPaymentId: order.razorpayPaymentId,
    });
  }
}
