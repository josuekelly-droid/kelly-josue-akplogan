
"use client";

import { Mail } from "lucide-react";
import {
  FaGithub,
  FaXTwitter,
  FaLinkedin,
} from "react-icons/fa6";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { ThemeToggle } from "../theme/theme-toggle";

export function Navbar() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Navbar");

  function changeLocale(nextLocale: "fr" | "en") {
    if (nextLocale !== locale) {
      router.replace(pathname, { locale: nextLocale });
    }
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Accueil">
          JK<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/#projects">{t("projects")}</Link>
          <Link href="/journal">{t("journal")}</Link>
        </div>

        <div className="nav-actions">
          <a
            href="https://github.com/josuekelly-droid"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub size={17} />
          </a>

          <a
            href="https://x.com/kelly_jxjx"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            title="X (Twitter)"
          >
            <FaXTwitter size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/kellyjosueakplogan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin size={17} />
          </a>

          <a
            href="mailto:kelly.webnux@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <Mail size={17} strokeWidth={1.7} />
          </a>

          <span className="nav-separator" />

          <ThemeToggle />

          <div className="language-switch" aria-label="Language selection">
            <button
              type="button"
              onClick={() => changeLocale("fr")}
              className={locale === "fr" ? "active" : ""}
              aria-label="Passer en français"
              aria-pressed={locale === "fr"}
            >
              FR
            </button>

            <span aria-hidden="true">/</span>

            <button
              type="button"
              onClick={() => changeLocale("en")}
              className={locale === "en" ? "active" : ""}
              aria-label="Switch to English"
              aria-pressed={locale === "en"}
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
