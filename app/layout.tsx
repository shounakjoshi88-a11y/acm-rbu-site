import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ACM RBU Student Chapter",
  description: "The ACM student chapter at Ramdeobaba University, Nagpur.",
  icons: { icon: "/media/acm-logo-200.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="no-js">
      <body>{children}</body>
    </html>
  );
}
