import { notFound } from "next/navigation";

// Any URL that matches no page lands here, so it renders the branded
// (site)/not-found.tsx inside the site layout with a real 404 status.
export default function CatchAll() {
  notFound();
}
