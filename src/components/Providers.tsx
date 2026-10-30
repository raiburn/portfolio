"use client";

import NextLink from "next/link";
import { LinkProvider } from "@stylhero/ui";

// Stylhero links (Link, List, Menu...) render through next/link for client-side navigation.
export function Providers({ children }: { children: React.ReactNode }) {
  return <LinkProvider component={NextLink}>{children}</LinkProvider>;
}
