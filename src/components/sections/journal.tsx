import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getJournalArticles } from "@/lib/journal";

export async function Journal() {
  const t = await getTranslations("Journal");
  const locale = await getLocale();

  const articles = getJournalArticles(
  locale as "fr" | "en"
).slice(0, 3);
  const dateLocale = locale === "fr" ? "fr-FR" : "en-US";

  return (
    <section className="journal-section" id="journal">
      <div className="journal-container">
        <div className="journal-heading">
          <div>
            <span className="section-label">{t("label")}</span>

            <h2>
              Journal<span>.</span>
            </h2>

            <p className="section-description">
              {t("description")}
            </p>
          </div>

          <Link
            href={`/${locale}/journal`}
            className="journal-all-link"
          >
            {t("viewAll")} <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="journal-list">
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

                <h3>
                  <Link href={`/${locale}/journal/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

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
                    {t("readArticle")} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}