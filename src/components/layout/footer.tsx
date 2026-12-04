
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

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
    label: "X",
    href: "https://x.com/kelly_jxjx",
    icon: FaXTwitter,
  },
];

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-cta">
          <span className="section-eyebrow">{t("eyebrow")}</span>

          <h2>
            {t("headingLine1")}
            <br />
            {t("headingLine2")}
          </h2>

          <a
            href="mailto:kelly.webnux@gmail.com"
            className="footer-contact-link"
          >
            {t("contact")}
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="footer-divider" />

        <div className="footer-main">
          <Link href={`/${locale}`} className="footer-logo">
            JK<span>.</span>
          </Link>

          <p className="footer-description">
            {t("role")}
            <br />
            {t("specialization")}
          </p>

          <nav className="footer-navigation" aria-label={t("navigationLabel")}>
            <Link href={`/${locale}/#projects`}>{t("projects")}</Link>
            <Link href={`/${locale}/journal`}>{t("journal")}</Link>
            <Link href={`/${locale}/#about`}>{t("about")}</Link>
          </nav>

          <div className="footer-socials">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Kelly Josue Akplogan</span>

          <span className="footer-location">
            {t("location")}
          </span>

          <a href="#top" className="footer-back-top">
            {t("backToTop")}
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
