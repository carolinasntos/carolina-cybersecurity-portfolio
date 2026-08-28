import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carolina de los Santos | Cybersecurity & Networks",
  description: "Portfolio of Carolina de los Santos, a Computer Science and Technology engineer focused on cybersecurity, network infrastructure, and secure systems.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
