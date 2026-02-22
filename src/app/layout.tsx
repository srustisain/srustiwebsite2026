import type { Metadata } from "next";
import { inter, spaceGrotesk, jetbrainsMono } from "@/lib/fonts";
import { ThemeProvider } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Srusti Sain — Lab Automation · AI/ML · Neuroscience",
  description:
    "Portfolio of Srusti Sain — Lab Automation Engineer bridging robotics, AI/ML, and neuroscience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var c = document.cookie.match(/theme=(dark|light)/);
                  var t = c ? c[1] : 'dark';
                  document.documentElement.className = t + ' ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}';
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
