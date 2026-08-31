import React from "react";
import "./globals.css";

export const metadata = {
  title: "Praktikum Next.js",
  description: "Belajar Routing Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}