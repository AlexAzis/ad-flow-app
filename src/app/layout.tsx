import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import FeedbackHost from "@/components/common/Feedback";
import TooltipHost from "@/components/common/TooltipHost";

const dmSans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ARGUS",
  description: "Advertising production scheduling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dmSans.className}>
        {children}
        <FeedbackHost />
        <TooltipHost />
      </body>
    </html>
  );
}
