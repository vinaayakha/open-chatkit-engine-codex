import "@open-chatkit/react/styles.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open ChatKit Engine Demo",
  description: "OSS ChatKit-style UI engine demo",
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
