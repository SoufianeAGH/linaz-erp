import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Linaz ERP",
  description: "Prototype cliquable de l'ERP Linaz Living",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <div className="ambiance" aria-hidden="true"><i /><i /><i /></div>
        <div className="relative z-10">
          <Nav />
          <main className="lg:pl-[296px]">
            <div className="mx-auto max-w-6xl px-4 sm:px-8 py-8 lg:py-10">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
