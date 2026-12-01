/**
 * Hotjar, on the pricing page and nowhere else.
 *
 * It records the screen. People drop real business mail into this site, so
 * session replay anywhere near the viewer or the workspace would capture
 * message bodies, subjects and senders. /pricing is a static marketing page
 * with no message on it.
 *
 * Off until the id is set. Empty means no script, no request.
 */

const HOTJAR_ID = process.env.NEXT_PUBLIC_HOTJAR_ID ?? "";

let hotjarLoaded = false;

/** Load Hotjar. Call from the pricing page only — see the note at the top. */
export function loadHotjar(): void {
  if (hotjarLoaded || !HOTJAR_ID || typeof window === "undefined") return;
  hotjarLoaded = true;
  const w = window as unknown as Record<string, unknown>;
  w._hjSettings = { hjid: Number(HOTJAR_ID), hjsv: 6 };
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://static.hotjar.com/c/hotjar-${HOTJAR_ID}.js?sv=6`;
  document.head.append(script);
}
