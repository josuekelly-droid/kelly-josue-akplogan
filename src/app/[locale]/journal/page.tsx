import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
} from "lucide-react";
import { getJournalArticles } from "@/lib/journal";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("JournalPage");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}/journal`,
      languages: {
        fr: "/fr/journal",
        en: "/en/journal",
      },
    },
  };
}

export default async function JournalPage() {
  const locale = await getLocale();

  setRequestLocale(locale);

  const t = await getTranslations("JournalPage");

  const articles = getJournalArticles(
    locale as "fr" | "en"
  );

  const dateLocale = locale === "fr" ? "fr-FR" : "en-US";

  return (
    <main className="journal-page">
      <div className="journal-page-container">
        <Link href={`/${locale}`} className="journal-back-link">
          <ArrowLeft size={15} />
          {t("back")}
        </Link>

        <header className="journal-page-header">
          <span className="section-label">{t("label")}</span>

          <h1>
            {t("heading")}<span>.</span>
          </h1>

          <p>{t("description")}</p>
        </header>

        <div className="journal-page-count">
          <span>{t("allArticles")}</span>

          <span>
            {String(articles.length).padStart(2, "0")} {t("posts")}
          </span>
        </div>

        <div className="journal-list journal-page-list">
          {articles.map((article, index) => (
            <article className="journal-card" key={article.slug}>
              <div className="journal-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="journal-card-content">
                <div className="journal-meta">
                  <span>{article.category}</span>
                  <span className="journal-meta-dot">·</span>

                  <time dateTime={article.date}>
                    {new Date(`${article.date}T12:00:00`).toLocaleDateString(
                      dateLocale,
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </time>
                </div>

                <h2>
                  <Link href={`/${locale}/journal/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>

                <p className="journal-excerpt">
                  {article.excerpt}
                </p>

                <div className="journal-card-footer">
                  <span className="journal-reading-time">
                    <Clock3 size={13} />
                    {article.readingTime}
                  </span>

                  <Link
                    href={`/${locale}/journal/${article.slug}`}
                    className="journal-read-link"
                  >
                    {t("readArticle")} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}