import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Abhishek & Manisha | Auspicious Wedding",
  description:
    "Auspicious is Lord Vishnu... We cordially request your gracious presence at the auspicious wedding ceremony of Abhishek and Manisha on Sunday, Asar 28, 2083 BS (12th July 2026).",
  keywords: [
    "Abhishek",
    "Manisha",
    "Hindu Wedding",
    "Luxury Wedding Invitation",
    "Janakpur",
    "Girija",
    "Lord Vishnu Blessing",
  ],
  openGraph: {
    title: "Abhishek & Manisha | Auspicious Royal Wedding Invitation",
    description:
      "We cordially request your gracious presence at the wedding ceremony of Abhishek and Manisha on Sunday, 12th July 2026 at Girija, Janakpur-2, Dhanusha.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[var(--bg-ivory)] text-[var(--text-dark)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
