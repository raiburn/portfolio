import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared look for the link-preview images (opengraph-image.tsx files).
export const ogSize = { width: 1200, height: 630 };

// Stylhero dark theme values (tokens.json); the image renderer can't read CSS variables.
export const ogColors = {
  bg: "#0a1220", // surface
  heading: "#e8eef7", // ink
  text: "#9fb0c8", // ink-muted
  muted: "#9fb0c8", // ink-muted
  accent: "#7fb2ff", // primary
  chip: "#16264a", // primary-soft
};

// Images under /public as data URLs, since the image renderer can't fetch relative paths.
export async function publicImage(src: string) {
  const data = await readFile(join(process.cwd(), "public", src));
  const type = src.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data.toString("base64")}`;
}

export function Chip({ children }: { children: string }) {
  return (
    <div
      style={{
        display: "flex",
        borderRadius: 999,
        background: ogColors.chip,
        color: ogColors.accent,
        fontSize: 22,
        padding: "6px 18px",
      }}
    >
      {children}
    </div>
  );
}
