
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { getGitHubActivity } from "@/lib/github";
import { GitHubSnake } from "@/components/sections/GitHubSnake";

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
  const isFrench = locale === "fr";
  const intlLocale = isFrench ? "fr-FR" : "en-US";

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

  const {
    profile,
    languages,
    contributions,
    pinnedRepositories,
  } = data;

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

    const previousDate =
      index > 0
        ? contributions.weeks[index - 1].contributionDays[0]?.date
        : undefined;

    const previousMonth = previousDate
      ? new Date(`${previousDate}T12:00:00`).getMonth()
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
      <div className="github-profile-card github-animated-card">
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

      {/* Pinned repositories */}
      <div className="github-pinned-card github-animated-card">
        <div className="github-card-heading">
          <div>
            <span className="section-label">
              {isFrench ? "SÉLECTION GITHUB" : "GITHUB SELECTION"}
            </span>

            <h3>
              {isFrench
                ? "Repositories épinglés"
                : "Pinned repositories"}
            </h3>
          </div>

          <a
            href={`https://github.com/${profile.login}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="github-view-link"
          >
            {isFrench ? "Tout voir" : "View all"} ↗
          </a>
        </div>

        {pinnedRepositories.length > 0 ? (
          <div className="github-pinned-grid">
            {pinnedRepositories.map((repository) => (
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-pinned-repo"
                key={repository.name}
              >
                <div className="github-pinned-repo-header">
                  <svg
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z"
                    />
                    <path d="M8 8h8M8 12h8M8 16h4" />
                  </svg>

                  <span>{repository.name}</span>

                  <span className="github-pinned-arrow">↗</span>
                </div>

                <p className="github-pinned-description">
                  {repository.description}
                </p>

                <div className="github-pinned-meta">
                  {repository.language && (
                    <span className="github-pinned-language">
                      <span
                        className="language-dot"
                        style={{
                          backgroundColor: repository.language.color,
                        }}
                      />
                      {repository.language.name}
                    </span>
                  )}

                  <span className="github-pinned-count">
                    <span aria-hidden="true">★</span>
                    {formatNumber(repository.stars)}
                  </span>

                  <span className="github-pinned-count">
                    <svg
                      viewBox="0 0 16 16"
                      width="13"
                      height="13"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M5.5 3.25a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0Zm-3 9.5a3.75 3.75 0 0 1 7.5 0v.5h-7.5v-.5Zm9.25-9.5a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0Zm-1 5.25h.75a3.25 3.25 0 0 1 3.25 3.25v1.5h-3v-.5a5.2 5.2 0 0 0-1-3.05Z" />
                    </svg>
                    {formatNumber(repository.forks)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="activity-message">
            {isFrench
              ? "Aucun repository épinglé pour le moment."
              : "No pinned repositories yet."}
          </p>
        )}
      </div>

      {/* Most used languages */}
      <div className="github-languages-card github-animated-card">
        <div className="github-card-heading">
          <div>
            <span className="section-label">
              {t("technologyOverview")}
            </span>
            <h3>{t("mostUsedLanguages")}</h3>
          </div>

          <span className="github-card-note">
            {isFrench
              ? "Tous les dépôts publics contributifs"
              : "All contributed public repositories"}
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

                  <span className="language-name">
                    {language.name === "Other"
                      ? isFrench
                        ? "Autres"
                        : "Other"
                      : language.name}
                  </span>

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
      <div className="github-contributions-card github-animated-card">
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

        {contributions.weeks.length > 0 ? (
          <>
            <div className="activity-scroll">
              <div className="activity-calendar">
                <div className="activity-months">
                  {months.map((month, index) => (
                    <span key={index}>{month}</span>
                  ))}
                </div>

                
<div
  className="activity-grid"
  style={{
    ["--snake-columns" as string]: contributions.weeks.length,
  }}
>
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

  <GitHubSnake weekCount={contributions.weeks.length} />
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
          </>
        ) : (
          <p className="activity-message">
            {isFrench
              ? "Le calendrier des contributions est momentanément indisponible."
              : "The contribution calendar is temporarily unavailable."}
          </p>
        )}
      </div>
    </section>
  );
}
