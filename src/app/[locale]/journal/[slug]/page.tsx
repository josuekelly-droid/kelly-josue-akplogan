import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
} from "lucide-react";
import {
  getJournalArticles,
  getJournalArticle,
  type JournalLocale,
} from "@/lib/journal";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => {
    const articles = getJournalArticles(locale);

    return articles.map((article) => ({
      locale,
      slug: article.slug,
    }));
  });
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;

  if (!hasLocale(routing.locales, requestedLocale)) {
    return {
      title: "Article not found | Josue Kelly Akplogan",
    };
  }

  const locale = requestedLocale as JournalLocale;
  const article = getJournalArticle(slug, locale);

  if (!article) {
    return {
      title:
        locale === "fr"
          ? "Article introuvable | Josue Kelly Akplogan"
          : "Article not found | Josue Kelly Akplogan",
    };
  }

  return {
    title: `${article.title} | Josue Kelly Akplogan`,
    description: article.excerpt,
    alternates: {
      canonical: `/${locale}/journal/${slug}`,
      languages: {
        fr: `/fr/journal/${slug}`,
        en: `/en/journal/${slug}`,
      },
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export default async function JournalArticlePage({
  params,
}: Props) {
  const { locale: requestedLocale, slug } = await params;

  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound();
  }

  const locale = requestedLocale as JournalLocale;

  setRequestLocale(locale);

  const t = await getTranslations("JournalArticle");

  const article = getJournalArticle(slug, locale);

  if (!article) {
    notFound();
  }

  const journalArticles = getJournalArticles(locale);

  const currentIndex = journalArticles.findIndex(
    (item) => item.slug === slug
  );

  const nextArticle = journalArticles[currentIndex + 1] ?? null;
  const previousArticle = journalArticles[currentIndex - 1] ?? null;

  const dateLocale = locale === "fr" ? "fr-FR" : "en-US";

  return (
    <main className="article-page">
      <div className="article-container">
        <Link
          href={`/${locale}/journal`}
          className="journal-back-link"
        >
          <ArrowLeft size={15} />
          {t("back")}
        </Link>

        <header className="article-header">
          <span className="article-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="article-excerpt">
            {article.excerpt}
          </p>

          <div className="article-meta">
            <time dateTime={article.date}>
              {new Date(`${article.date}T12:00:00`).toLocaleDateString(
                dateLocale,
                {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }
              )}
            </time>

            <span>·</span>

            <span className="article-reading-time">
              <Clock3 size={14} />
              {article.readingTime}
            </span>
          </div>
        </header>

        <div className="article-divider" />

        <article className="article-content">
          {article.content.map((section, index) => (
            <section
              className="article-content-section"
              key={section.heading}
            >
              <span className="article-section-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>

        <div className="article-divider" />

        <div className="article-navigation">
          <div>
            <span className="article-navigation-label">
              {previousArticle ? t("previous") : t("backToJournal")}
            </span>

            {previousArticle ? (
              <Link
                href={`/${locale}/journal/${previousArticle.slug}`}
              >
                {previousArticle.title}
                <ArrowUpRight size={14} />
              </Link>
            ) : (
              <Link href={`/${locale}/journal`}>
                {t("exploreAll")}
                <ArrowUpRight size={14} />
              </Link>
            )}
          </div>

          {nextArticle && (
            <div className="article-next">
              <span className="article-navigation-label">
                {t("next")}
              </span>

              <Link href={`/${locale}/journal/${nextArticle.slug}`}>
                {nextArticle.title}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          )}
        </div>

        <div className="article-footer">
          <span>{t("end")}</span>

          <Link href={`/${locale}/journal`}>
            {t("more")} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}