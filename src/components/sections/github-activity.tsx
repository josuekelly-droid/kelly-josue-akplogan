
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getGitHubActivity } from "@/lib/github";

function getIntensity(count: number) {
  if (count === 0) return "activity-level-0";
  if (count <= 2) return "activity-level-1";
  if (count <= 5) return "activity-level-2";
  if (count <= 9) return "activity-level-3";
  return "activity-level-4";
}

export async function GitHubActivity() {
  const t = await getTranslations("GitHubActivity");
  const locale = await getLocale();
  const intlLocale = locale === "fr" ? "fr-FR" : "en-US";

  const formatNumber = (value: number) =>
    new Intl.NumberFormat(intlLocale).format(value);

  const data = await getGitHubActivity();

  if (!data) {
    return (
      <section className="activity-section" id="activity">
        <div className="section-heading">
          <span className="section-label">{t("openSource")}</span>
          <h2>
            {t("title")}<span>.</span>
          </h2>
        </div>
        <p className="activity-message">{t("unavailable")}</p>
      </section>
    );
  }

  const { profile, languages, contributions } = data;

  const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(intlLocale, {
      month: "short",
      day: "numeric",
    });

  const firstDay = contributions.weeks[0]?.contributionDays[0];
  const lastWeek = contributions.weeks[contributions.weeks.length - 1];
  const lastDay =
    lastWeek?.contributionDays[lastWeek.contributionDays.length - 1];

  const startLabel = firstDay ? formatDate(firstDay.date) : "";
  const endLabel = lastDay ? formatDate(lastDay.date) : "";

  const months = contributions.weeks.map((week, index) => {
    const date = week.contributionDays[0]?.date;

    if (!date) return "";

    const currentMonth = new Date(`${date}T12:00:00`).getMonth();
    const previousMonth =
      index > 0
        ? new Date(
            `${contributions.weeks[index - 1].contributionDays[0].date}T12:00:00`
          ).getMonth()
        : -1;

    return currentMonth !== previousMonth
      ? new Date(`${date}T12:00:00`).toLocaleDateString(intlLocale, {
          month: "short",
        })
      : "";
  });

  return (
    <section className="activity-section" id="activity">
      <div className="section-heading">
        <span className="section-label">{t("sectionLabel")}</span>
        <h2>
          {t("title")}<span>.</span>
        </h2>
        <p className="section-description">{t("description")}</p>
      </div>

      {/* GitHub profile */}
      <div className="github-profile-card">
        <div className="github-profile-main">
          <Image
            src={profile.avatarUrl}
            alt={t("avatarAlt", { name: profile.name })}
            width={88}
            height={88}
            className="github-avatar"
            unoptimized
          />

          <div className="github-profile-info">
            <span className="github-profile-label">
              {t("profileLabel")}
            </span>
            <h3>{profile.name}</h3>
            <a
              href={`https://github.com/${profile.login}`}
              target="_blank"
              rel="noopener noreferrer"
              className="github-username"
            >
              @{profile.login}
            </a>
            <p>{profile.bio}</p>
          </div>

          <a
            href={`https://github.com/${profile.login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="github-view-link"
          >
            {t("viewProfile")} ↗
          </a>
        </div>

        <div className="github-stats">
          <div className="github-stat">
            <span className="github-stat-value">
              {formatNumber(profile.repositories)}
            </span>
            <span className="github-stat-label">
              {t("repositories")}
            </span>
          </div>

          <div className="github-stat">
            <span className="github-stat-value">
              {formatNumber(profile.followers)}
            </span>
            <span className="github-stat-label">
              {t("followers")}
            </span>
          </div>

          <div className="github-stat">
            <span className="github-stat-value">
              {formatNumber(profile.following)}
            </span>
            <span className="github-stat-label">
              {t("following")}
            </span>
          </div>
        </div>
      </div>

      {/* Most used languages */}
      <div className="github-languages-card">
        <div className="github-card-heading">
          <div>
            <span className="section-label">
              {t("technologyOverview")}
            </span>
            <h3>{t("mostUsedLanguages")}</h3>
          </div>
          <span className="github-card-note">
            {t("publicRepositories")}
          </span>
        </div>

        {languages.length > 0 ? (
          <>
            <div className="language-bar">
              {languages.map((language) => (
                <span
                  key={language.name}
                  style={{
                    width: `${language.percentage}%`,
                    backgroundColor: language.color,
                  }}
                  title={`${language.name}: ${language.percentage.toFixed(1)}%`}
                />
              ))}
            </div>

            <div className="language-list">
              {languages.map((language) => (
                <div className="language-item" key={language.name}>
                  <span
                    className="language-dot"
                    style={{ backgroundColor: language.color }}
                  />
                  <span className="language-name">{language.name}</span>
                  <span className="language-percentage">
                    {language.percentage.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="activity-message">
            {t("noLanguageData")}
          </p>
        )}
      </div>

      {/* Annual contributions */}
      <div className="github-contributions-card">
        <div className="github-contributions-header">
          <div>
            <span className="section-label">
              {t("yearlyContributions")}
            </span>
            <h3>
              {t("contributionsFor", { year: contributions.year })}
            </h3>
          </div>

          <div className="contribution-total">
            <strong>{formatNumber(contributions.total)}</strong>
            <span>{t("contributions")}</span>
          </div>
        </div>

        <div className="activity-scroll">
          <div className="activity-calendar">
            <div className="activity-months">
              {months.map((month, index) => (
                <span key={index}>{month}</span>
              ))}
            </div>

            <div className="activity-grid">
              {contributions.weeks.map((week, weekIndex) => (
                <div className="activity-week" key={weekIndex}>
                  {week.contributionDays.map((day) => (
                    <div
                      key={day.date}
                      className={`activity-day ${getIntensity(
                        day.contributionCount
                      )}`}
                      title={t("contributionTooltip", {
                        count: day.contributionCount,
                        date: day.date,
                      })}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="activity-footer">
          <span>
            {startLabel} — {endLabel}, {contributions.year}
          </span>

          <div className="activity-legend">
            <span>{t("less")}</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`activity-day activity-level-${level}`}
              />
            ))}
            <span>{t("more")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
