// Meta Pixel for scalwise.online. The ID is public by design (it is visible in
// every page's source), so it lives in code rather than in an env var.
export const META_PIXEL_ID = "1466621442326837";

type Fbq = (command: "track" | "trackCustom", event: string, params?: Record<string, unknown>) => void;

/** Sends a standard Meta event (e.g. "Lead"). Does nothing if the pixel hasn't loaded or is blocked. */
export function trackMetaEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", event, params);
}
