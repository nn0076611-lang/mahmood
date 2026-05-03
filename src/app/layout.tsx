export const metadata = {
  title: "DailyFocusX",
  description: "Daily productivity tips to improve your life",
};

import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h1>DailyFocusX</h1>
          <div>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          <p>© 2026 DailyFocusX</p>
        </footer>
      </body>
    </html>
  );
}