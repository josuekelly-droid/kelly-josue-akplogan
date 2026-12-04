
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/josuekelly-droid",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kellyjosueakplogan",
    icon: FaLinkedin,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/kelly_jxjx",
    icon: FaXTwitter,
  },
];

export function About() {
  const t = useTranslations("About");

  return (
    <section id="about" className="about-section">
      <div className="about-layout">
        <div className="about-heading">
          <span className="section-label">{t("label")}</span>

          <h2>
            {t("headingLine1")}
            <br />
            <span>{t("headingLine2")}</span>
          </h2>
        </div>

        <div className="about-content">
          <p className="about-description">
            {t("description")}
          </p>

          <p className="about-description secondary">
            {t("secondaryDescription")}
          </p>

          <div className="about-location">
            <span className="status-dot" />
            {t("location")}
          </div>

          <p className="about-availability">
            {t("availability")}
          </p>

          <div className="about-actions">
            <a
              href="mailto:kelly.webnux@gmail.com"
              className="about-contact"
            >
              {t("contact")}
              <ArrowUpRight size={16} />
            </a>

            <div className="about-socials">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={17} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
