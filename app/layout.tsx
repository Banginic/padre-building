import "./globals.css";
import "./my_css.css";
import ReCaptchaProvider from "@/providers/ReCaptchaProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import ProviderLayout from "./ProviderLayout";
import localFont from "next/font/local";
import GoogleTranslate from "@/i18n/components/GoogleTranslation";
import {
  createPersonStructuredData,
  createWebsiteStructuredData,
} from "@/metadata/structuredData";
import { baseMetadata } from "@/metadata/baseMetadata";

const structuredData = [
  createWebsiteStructuredData(),
  createPersonStructuredData(),
];

export const viewport = {
  themeColor: "#818cf8",
};
const bodyFont = localFont({
  src: [
    {
      path: "../fonts/Inter-Body-Normal.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-body",
});

const displayFont = localFont({
  src: [
    {
      path: "../fonts/PlusJakartaSans-Display-Normal.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/PlusJakartaSans-Display-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
});
export const metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${displayFont.variable}  font-body  antialiased`}
    >
      <head>

         <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body
        className={` page-text 
         `}
      >
        <GoogleTranslate />
        <ReCaptchaProvider>
          <ProviderLayout>{children}</ProviderLayout>
        </ReCaptchaProvider>

        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
