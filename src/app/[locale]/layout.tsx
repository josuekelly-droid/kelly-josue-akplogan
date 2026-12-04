
import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";

import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import "../globals.css";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { Navbar } from "@/components/layout/navbar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kelly-akplogan.online"
).replace(/\/$/, "");

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const isFrench = locale === "fr";

  const title = isFrench
    ? "Josue Kelly Akplogan — Ingénieur Full-Stack TypeScript"
    : "Josue Kelly Akplogan — Full-Stack TypeScript Engineer";

  const description = isFrench
    ? "Josue Kelly Akplogan, ingénieur Full-Stack TypeScript spécialisé en ingénierie produit, développement de plateformes et expériences numériques."
    : "Josue Kelly Akplogan is a Full-Stack TypeScript Engineer specializing in product engineering, platform development and digital experiences.";

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: title,
      template: "%s | Josue Kelly Akplogan",
    },

    description,

    applicationName: "Josue Kelly Akplogan — Portfolio",

    authors: [
      {
        name: "Josue Kelly Akplogan",
        url: siteUrl,
      },
    ],

    creator: "Josue Kelly Akplogan",
    publisher: "Josue Kelly Akplogan",

    keywords: [
      "Josue Kelly Akplogan",
      "Full-Stack TypeScript Engineer",
      "Développeur Full-Stack",
      "TypeScript",
      "React",
      "Next.js",
      "Product Engineering",
      "Platform Development",
      "Benin Developer",
    ],

    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        en: "/en",
        "x-default": "/fr",
      },
    },

    openGraph: {
      type: "website",
      locale: isFrench ? "fr_FR" : "en_US",
      url: `${siteUrl}/${locale}`,
      siteName: "Josue Kelly Akplogan — Portfolio",
      title,
      description,
      images: [
        {
          url: `${siteUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/twitter-image`],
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

    category: "technology",
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#F7F7F5",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#171918",
    },
  ],
};

export default async function LocaleLayout({
  children,
}: Pick<Props, "children">) {
  const locale = await getRootLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body>
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <ThemeProvider>
            <Navbar />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
