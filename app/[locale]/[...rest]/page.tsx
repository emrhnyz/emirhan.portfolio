import { notFound } from "next/navigation";

// Sends unknown URLs under /tr and /en to the localized not-found page.
export default function CatchAllPage() {
  notFound();
}
