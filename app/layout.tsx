import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClientProof — Get Testimonials in 60 Seconds",
  description: "Share one link. Clients fill a 3-question form. Embed your wall of proof in 5 minutes. No chasing required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
