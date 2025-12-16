import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins", 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "SecondMart – Buy & Sell Second-Hand Vehicles",
  description: "Find trusted second-hand cars, bikes & scooters near you at SecondMart. Affordable, reliable, and verified sellers.",
  openGraph: {
    title: "SecondMart – Buy & Sell Second-Hand Vehicles",
    description: "Find trusted second-hand cars, bikes & scooters near you.",
    url: "https://secondmart.in",
    siteName: "SecondMart",
    images: [
      {
        url: "/Logo.png",
        width: 1200,
        height: 630,
        alt: "SecondMart Marketplace",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://secondmart.in/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <meta name="google-site-verification" content="odx5rOOfqOJjJleqVKLYWCz2AfpnuUPTJwCbSqWQxqI" />
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
