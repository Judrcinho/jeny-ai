import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Jeny | Small business automation on Sydney’s Northern Beaches",
  description:
    "I’m Jeny, a local software engineer helping small businesses automate everyday admin, from quote follow-ups to booking reminders.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
