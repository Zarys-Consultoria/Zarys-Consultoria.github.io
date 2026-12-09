import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";

const GTM_ID = "GTM-5TLVS4CN";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL = "https://zarysconsultoria.com.br";
const title = "Zarys Consultoria | Estruturando seu crescimento";
const description =
  "A Zarys conecta gestão, processos e tecnologia para estruturar empresas que querem crescer. Conheça também nossos produtos: Dockter, GitCar e Climhub.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Zarys Consultoria",
  authors: [{ name: "Zarys" }],
  keywords: [
    "Zarys",
    "Zarys Consultoria",
    "consultoria de tecnologia",
    "gestão",
    "processos",
    "tecnologia",
    "Dockter",
    "GitCar",
    "Climhub",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Zarys Consultoria",
    title,
    description:
      "Gestão, processos e tecnologia conectados para estruturar o crescimento da sua empresa.",
    images: [
      {
        url: "/assets/og-zarys.png",
        width: 1200,
        height: 630,
        alt: "Zarys Consultoria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/og-zarys.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zarys Consultoria",
  legalName: "Zarys Consultoria Ltda",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/zarys-logo-completo.png`,
  email: "contato@zarysconsultoria.com.br",
  taxID: "64.817.120/0001-69",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Pais Leme, 215, conj. 1713",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "05424-150",
    addressCountry: "BR",
  },
  sameAs: [
    "https://www.instagram.com/zarys.consultoria/",
    "https://www.linkedin.com/company/zarys-consultoria/",
  ],
};

export const viewport: Viewport = {
  themeColor: "#023B43",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <noscript>
          <style>{`.reveal { opacity: 1 !important; animation: none !important; }`}</style>
        </noscript>
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
