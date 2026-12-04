
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getLocale } from "next-intl/server";

export default async function NotFound() {
  const locale = await getLocale();
  const isFrench = locale === "fr";

  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-top">
          <span className="not-found-label">
            JOSUE KELLY AKPLOGAN
          </span>

          <span className="not-found-code">
            ERROR / 404
          </span>
        </div>

        <div className="not-found-content">
          <div className="not-found-number">
            404<span>.</span>
          </div>

          <span className="not-found-eyebrow">
            {isFrench ? "PAGE INTROUVABLE" : "PAGE NOT FOUND"}
          </span>

          <h1>
            {isFrench
              ? "Cette page semble introuvable."
              : "This page seems to be missing."}
          </h1>

          <p>
            {isFrench
              ? "La page que vous recherchez n'existe pas, a été déplacée ou n'est plus disponible."
              : "The page you are looking for doesn't exist, has been moved, or is no longer available."}
          </p>

          <div className="not-found-actions">
            <Link
              href={`/${locale}`}
              className="not-found-home"
            >
              <ArrowLeft size={16} />
              {isFrench ? "Retour à l'accueil" : "Back to homepage"}
            </Link>

            <Link
              href={`/${locale}#projects`}
              className="not-found-projects"
            >
              {isFrench ? "Explorer les projets" : "Explore projects"}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="not-found-bottom">
          <span>
            {isFrench ? "RIEN À TROUVER ICI." : "NOTHING TO FIND HERE."}
          </span>

          <span>
            © 2026 JOSUE KELLY AKPLOGAN
          </span>
        </div>
      </div>

      <div className="not-found-decoration" aria-hidden="true">
        404
      </div>
    </main>
  );
}
