import { Fragment } from "react";
import { Text } from "@stylhero/ui";

// Renders **text** as highlighted text.
export function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <Text key={i} variant="strong">
        {part}
      </Text>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
