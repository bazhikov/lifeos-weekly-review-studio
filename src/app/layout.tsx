import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Weekly Review Studio", template: "%s · Weekly Review Studio" },
  description: "A 12-week review and planning studio with fictional data.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main-content">Skip to content</a>
        <header className="masthead">
          <div className="shell masthead-inner">
            <Link className="wordmark" href="/">
              <span className="mark" aria-hidden="true"><i /><i /><i /><i /></span>
              <span>Weekly Review Studio</span>
            </Link>
            <span className="badge demo-badge">Fictional data</span>
          </div>
        </header>
        <main id="main-content" className="shell main-content">{children}</main>
        <footer className="shell footer">LifeOS Web Lab <span aria-hidden="true">·</span> A fictional 12-week cycle</footer>
      </body>
    </html>
  );
}
