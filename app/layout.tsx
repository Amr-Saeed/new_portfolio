import type { Metadata } from "next";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/archivo-black";
import "@fontsource/instrument-serif";
import "@fontsource/ibm-plex-mono/400.css";
import Boot from "@/components/Boot";
import Filters from "@/components/Filters";
import Frame from "@/components/Frame";
import PointCloud from "@/components/PointCloud";
import Shell from "@/components/Shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Amr Saeed, full-stack developer", template: "%s · Amr Saeed" },
  description: "Computer engineer building enterprise SaaS with React, Next.js, Node.js and NestJS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PointCloud />
        <Shell>{children}</Shell>
        <Filters />
        <Frame />
        <div className="grain" aria-hidden />
        <Boot />
      </body>
    </html>
  );
}
