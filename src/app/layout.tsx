import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";

import { SiteShell } from "@/components/SiteShell";
import { ThemeProvider } from "@/components/themes-provider";
import { absoluteUrl, DEFAULT_DESCRIPTION, DEFAULT_SOCIAL_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import mark from "@/assets/growmati-mark.svg";
import "./globals.css"; 

// 1. Initialize Google Fonts optimized securely as local CSS variables
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  preload: false,
  variable: "--font-ibm-mono",
  display: "swap",
});

// 2. Set structural viewport configs native to Next.js layouts
export const viewport: Viewport = {
  themeColor: "#253329",
  width: "device-width",
  initialScale: 1,
};

// 3. Define root-level global metadata schemas matching growmati parameters
export const metadata: Metadata = {
  title: {
    default: "Regenerative intelligence for orchards",
    template: "%s — growমাটি",
  },
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Regenerative intelligence for orchards",
    description: DEFAULT_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1200, height: 630, alt: "growমাটি — regenerative intelligence for orchards" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Regenerative intelligence for orchards",
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              email: "info.growmati@gmail.com",
              telephone: "+919903506624",
              logo: absoluteUrl(mark.src),
            }).replace(/</g, "\\u003c"),
          }}
        />
        {/* Native accessibility keyboard fallback element */}
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        
        {/* Core providers, dark mode theme sync, and shell layout wrapper structures */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SiteShell>
              {children}
            </SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
