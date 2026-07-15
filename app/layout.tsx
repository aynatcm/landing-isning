import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../public/fonts/Inter-Thin-BETA.otf", weight: "100", style: "normal" },
    { path: "../public/fonts/Inter-ThinItalic-BETA.otf", weight: "100", style: "italic" },
    { path: "../public/fonts/Inter-ExtraLight-BETA.otf", weight: "200", style: "normal" },
    { path: "../public/fonts/Inter-ExtraLightItalic-BETA.otf", weight: "200", style: "italic" },
    { path: "../public/fonts/Inter-Light-BETA.otf", weight: "300", style: "normal" },
    { path: "../public/fonts/Inter-LightItalic-BETA.otf", weight: "300", style: "italic" },
    { path: "../public/fonts/Inter-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/Inter-Italic.otf", weight: "400", style: "italic" },
    { path: "../public/fonts/Inter-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/Inter-MediumItalic.otf", weight: "500", style: "italic" },
    { path: "../public/fonts/Inter-SemiBold.otf", weight: "600", style: "normal" },
    { path: "../public/fonts/Inter-SemiBoldItalic.otf", weight: "600", style: "italic" },
    { path: "../public/fonts/Inter-Bold.otf", weight: "700", style: "normal" },
    { path: "../public/fonts/Inter-BoldItalic.otf", weight: "700", style: "italic" },
    { path: "../public/fonts/Inter-ExtraBold.otf", weight: "800", style: "normal" },
    { path: "../public/fonts/Inter-ExtraBoldItalic.otf", weight: "800", style: "italic" },
    { path: "../public/fonts/Inter-Black.otf", weight: "900", style: "normal" },
    { path: "../public/fonts/Inter-BlackItalic.otf", weight: "900", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "../public/fonts/PlayfairDisplay-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-Italic.ttf", weight: "400", style: "italic" },
    { path: "../public/fonts/PlayfairDisplay-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-MediumItalic.ttf", weight: "500", style: "italic" },
    { path: "../public/fonts/PlayfairDisplay-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-SemiBoldItalic.ttf", weight: "600", style: "italic" },
    { path: "../public/fonts/PlayfairDisplay-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-BoldItalic.ttf", weight: "700", style: "italic" },
    { path: "../public/fonts/PlayfairDisplay-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-ExtraBoldItalic.ttf", weight: "800", style: "italic" },
    { path: "../public/fonts/PlayfairDisplay-Black.ttf", weight: "900", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-BlackItalic.ttf", weight: "900", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISNING MULTIMEDIA — Informe Creativo 2026",
  description:
    "Seis meses de ideas, diseño y experiencias digitales creadas para ayudar a cada marca a destacar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
