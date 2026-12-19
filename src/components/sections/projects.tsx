import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getTranslations } from "next-intl/server";

export async function Projects() {
  const t = await getTranslations("Projects");

  const projects = [
    {
      number: "01",
      key: "benelyo",
      name: "Benelyo",
      image: "/projects/benelyo.png",
      liveUrl: "https://benelyo.vercel/app",
      repository: "https://github.com/josuekelly-droid/BENELYO",
      featured: true,
    },
    {
      number: "02",
      key: "luxstay",
      name: "LuxStay",
      image: "/projects/luxstay.png",
      liveUrl: "https://luxstay-bj.vercel.app",
      repository: "https://github.com/josuekelly-droid/luxstay",
      featured: true,
    },
    {
      number: "03",
      key: "cryptoelectro",
      name: "CryptoElectro AU",
      image: "/projects/cryptoelectro-au.png",
      liveUrl: "https://cryptoelectro.au",
      repository: "https://github.com/josuekelly-droid/cryptoelectro-au",
      featured: true,
    },
    {
      number: "04",
      key: "pmOsonsOser",
      name: "PM Osons Oser",
      image: "/projects/pm-osons-oser.png",
      liveUrl: "https://pmosonsoser.com",
      repository: "https://github.com/josuekelly-droid/pmosonsoser",
      featured: false,
    },
    {
      number: "05",
      key: "tradingea",
      name: "TradingEA",
      image: "/projects/tradingea.png",
      liveUrl: null,
      repository: "https://github.com/josuekelly-droid/TradingEA",
      featured: false,
    },
  ] as const;

  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div>
          <span className="section-label">{t("label")}</span>

          <h2>
            {t("heading")}<span>.</span>
          </h2>

          <p className="section-description">{t("description")}</p>
        </div>

        <a
          href="https://github.com/josuekelly-droid"
          target="_blank"
          rel="noopener noreferrer"
          className="projects-all-link"
        >
          {t("exploreAll")} <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className={`project-card ${
              project.featured ? "project-featured" : ""
            }`}
            key={project.number}
          >
            <a
              href={project.liveUrl || project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="project-image-link"
              aria-label={t(
                project.liveUrl ? "aria.liveProject" : "aria.githubProject",
                { name: project.name }
              )}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={t(`items.${project.key}.imageAlt`)}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <span className="project-image-overlay">
                  <ArrowUpRight size={21} />
                </span>
              </div>
            </a>

            <div className="project-info">
              <div className="project-meta">
                <span>{project.number}</span>
                <span>{t(`items.${project.key}.category`)}</span>
              </div>

              <div className="project-title-row">
                <h3>{project.name}</h3>

                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                  aria-label={t("aria.repository", {
                    name: project.name,
                  })}
                >
                  <FaGithub size={17} />
                </a>
              </div>

              <p>{t(`items.${project.key}.description`)}</p>

              <div className="project-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-live-link"
                  >
                    {t("viewProject")} <ArrowUpRight size={14} />
                  </a>
                )}

                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-repo-link"
                >
                  {t("viewRepository")} <FaGithub size={14} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}