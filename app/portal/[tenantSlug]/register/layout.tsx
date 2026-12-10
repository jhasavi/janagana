import type { Metadata } from "next";

// Personal, transactional pages: keep them out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
