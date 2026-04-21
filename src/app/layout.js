import "./globals.css";
import { Providers } from "./providers";

export const metadata = {
  title: "Washh — Clean Your Ethereum Wallet",
  description: "An all-in-one Ethereum wallet hygiene toolkit. Revoke risky approvals, sweep dust tokens, hide spam NFTs, analyze transaction history, and protect against MEV.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" }
    ],
    apple: "/apple-touch-icon.png"
  },
  openGraph: {
    title: "Washh — Clean Your Ethereum Wallet",
    description: "Revoke approvals, sweep dust, hide spam NFTs, and clean up your onchain footprint.",
    images: ["/banner.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Washh — Clean Your Ethereum Wallet",
    description: "An all-in-one Ethereum wallet hygiene toolkit.",
    images: ["/banner.png"]
  }
};

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
