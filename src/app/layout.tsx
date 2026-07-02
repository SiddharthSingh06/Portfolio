import { Analytics } from "@vercel/analytics/next";
import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import type { Metadata } from "next";
import { JetBrains_Mono, Josefin_Sans } from "next/font/google";
import { headers } from "next/headers";

import Providers from "@/src/providers/providers";
import "@/src/styles/globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get("host") || "siddharth-singh.dev";
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;

  return {
    title: {
      template: "Siddharth Singh | %s",
      default: "Siddharth Singh | Full-Stack Developer & AI Enthusiast",
    },
    description:
      "Portfolio of Siddharth Singh, a Full-Stack developer & CS Engineering student building modern, responsive AI-driven web applications. Discover my projects, skills, and experience.",
    keywords: [
      "Siddharth Singh",
      "Siddharth Singh Portfolio",
      "Full-Stack Developer",
      "Software Engineer",
      "AI Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "Machine Learning",
      "Navi Mumbai",
    ],
    authors: [{ name: "Siddharth Singh", url: baseUrl }],
    creator: "Siddharth Singh",
    publisher: "Siddharth Singh",
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "Siddharth Singh | Full-Stack Developer",
      description: "Portfolio of Siddharth Singh, a Full-Stack developer & CS Engineering student building modern, responsive AI-driven web applications.",
      url: baseUrl,
      siteName: "Siddharth Singh Portfolio",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Siddharth Singh | Full-Stack Developer",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Siddharth Singh | Full-Stack Developer",
      description: "Portfolio of Siddharth Singh, a Full-Stack developer & CS Engineering student building modern, responsive AI-driven web applications.",
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} ${jetbrainsMono.variable} relative bg-black text-white antialiased select-none`}
      >
        <ReactLenis
          root
          options={{
            lerp: 0.1,
            duration: 1.4,
          }}
        >
          <main>
            <Providers>{children}</Providers>
          </main>
        </ReactLenis>
        <Analytics />
      </body>
    </html>
  );
}
