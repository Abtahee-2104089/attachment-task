"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

// ConvexReactClient requires a non-empty absolute URL at construction time.
// During `next build` (static prerender) we don't want to talk to a real
// deployment, but the constructor will throw "Provided address was not an
// absolute URL" if we hand it an empty string. Fall back to a placeholder
// when the env var is missing so prerendering completes; at runtime in
// the browser the real URL is injected by Next.js.
const url =
  process.env.NEXT_PUBLIC_CONVEX_URL && process.env.NEXT_PUBLIC_CONVEX_URL.length > 0
    ? process.env.NEXT_PUBLIC_CONVEX_URL
    : "https://placeholder.convex.cloud";

const client = new ConvexReactClient(url);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}