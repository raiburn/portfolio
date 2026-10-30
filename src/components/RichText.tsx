import { Fragment } from "react";

// Renders **text** as highlighted text.
export function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <span key={i} className="font-semibold text-ink">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
