import { renderOgImage } from "@/components/site/OgImage";

// One card for every page and locale, at a fixed URL that page metadata can name.
// Rendered once at build time into out/og-image.png.
export const dynamic = "force-static";

export function GET() {
  return renderOgImage(
    "Read .msg and .eml files with full formatting, inline images and attachments — parsed in your browser, never uploaded.",
  );
}
