import {
  Code2,
  Server,
  Workflow,
  Layers3,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

export async function Stack() {
  const t = await getTranslations("Stack");

  const stackCategories = [
    {
      number: "01",
      key: "frontend",
      icon: Code2,
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "React Native",
      ],
    },
    {
      number: "02",
      key: "backend",
      icon: Server,
      technologies: [
        "Node.js",
        "Python",
        "PHP",
        "Railway",
        "PostgreSQL",
        "REST API",
        "Express.js",
        "Prisma",
      ],
    },
    {
      number: "03",
      key: "tools",
      icon: Workflow,
      technologies: [
        "Git",
        "GitHub",
        "VS Code",
        "Figma",
        "Photoshop",
        "Windsurf",
        "WordPress",
      ],
    },
    {
      number: "04",
      key: "other",
      icon: Layers3,
      technologies: [
        "Docker",
        "MetaTrader",
        "MQL5",
      ],
    },
  ] as const;

  return (
    <section className="stack-section" id="stack">
      <div className="stack-container">
        <div className="stack-heading">
          <div>
            <span className="section-label">{t("label")}</span>

            <h2>
              {t("heading")}<span>.</span>
            </h2>

            <p className="section-description">
              {t("description")}
            </p>
          </div>

          <span className="stack-count">
            {t("count", { count: stackCategories.length })}
          </span>
        </div>

        <div className="stack-grid">
          {stackCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article className="stack-card" key={category.number}>
                <div className="stack-card-header">
                  <div className="stack-icon">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>

                  <span className="stack-number">
                    {category.number}
                  </span>
                </div>

                <h3>{t(`categories.${category.key}.title`)}</h3>

                <p className="stack-description">
                  {t(`categories.${category.key}.description`)}
                </p>

                <div className="stack-technologies">
                  {category.technologies.map((technology) => (
                    <span className="stack-tech" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}