import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/shell/SiteShell";
import { site } from "@/lib/site";
import { getPhotos } from "@/lib/photo";
import { liteScript } from "@/lib/perf";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const description =
  "Abhishek Thakur — eCommerce developer with 4+ years building Magento 2 and Adobe Experience Manager storefronts for Dell, SanDisk, Western Digital and more.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Magento 2 & AEM ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description,
  applicationName: `${site.name} Portfolio`,
  keywords: [
    site.name,
    "Abhishek Thakur developer",
    "Magento 2 Developer",
    "Adobe Commerce Developer",
    "AEM Developer",
    "Adobe Experience Manager",
    "eCommerce Developer India",
    "PHP Developer",
    "Frontend Developer",
    "Tailwind CSS",
    "Next.js",
    "Technodeft",
    "Portfolio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    firstName: site.first,
    lastName: site.last,
    url: "/",
    siteName: `${site.name} Portfolio`,
    locale: "en_IN",
    title: `${site.name} — ${site.roleLong}`,
    description: site.tagline + " " + description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.roleLong}`,
    description,
  },
  formatDetection: { email: false, address: false, telephone: false },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      givenName: site.first,
      familyName: site.last,
      jobTitle: site.roleLong,
      description: site.summary,
      url: site.url,
      image: `${site.url}/abhishek.jpg`,
      worksFor: { "@type": "Organization", name: site.company },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      alumniOf: { "@type": "EducationalOrganization", name: "IMAX, Chandigarh" },
      knowsAbout: [
        "Magento 2",
        "Adobe Commerce",
        "Adobe Experience Manager",
        "PHP",
        "GraphQL",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Alpine.js",
        "eCommerce",
      ],
      sameAs: [site.linkedin, site.github].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} Portfolio`,
      inLanguage: "en",
      author: { "@id": `${site.url}/#person` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9ede3" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1712" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t='dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + liteScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <SiteShell face={getPhotos().face}>{children}</SiteShell>
      </body>
    </html>
  );
}
