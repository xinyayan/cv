import type { Metadata } from "next";
import React from "react";

// The homepage is the static file public/index.html (see next.config.js).
// This layout only wraps the not-found page.
export const metadata: Metadata = {
  title: "Xinya Yan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          color: "#17202b",
        }}
      >
        {children}
      </body>
    </html>
  );
}
