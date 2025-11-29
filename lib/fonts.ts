import localFont from "next/font/local"

// Söhne font family - you need to add the font files to app/fonts/
// Expected files:
// - Söhne-Regular.woff2
// - Söhne-Bold.woff2
// - Söhne-Breit-Regular.woff2
// - Söhne-Breit-Bold.woff2

export const soehne = localFont({
  src: [
    {
      path: "../app/fonts/TestSöhne-Buch.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/TestSöhneMono-KräftigKursiv.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-soehne",
  display: "swap",
  // No fallback - only use Söhne
})
