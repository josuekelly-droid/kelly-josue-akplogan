export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  readingTime: string;
  featured: boolean;
  content: {
    heading: string;
    paragraphs: string[];
  }[];
};

export type JournalLocale = "fr" | "en";

const journalArticlesByLocale: Record<JournalLocale, JournalArticle[]> = {
  fr: [
    {
      slug: "building-digital-products",
      title: "Créer des produits numériques au-delà de l'interface",
      category: "INGÉNIERIE PRODUIT",
      date: "2026-12-04",
      excerpt:
        "Pourquoi la création d'un excellent produit numérique nécessite bien plus que la conception d'une interface esthétique.",
      readingTime: "5 min de lecture",
      featured: true,
      content: [
        {
          heading: "Bien plus que ce que voient les utilisateurs",
          paragraphs: [
            "Un produit numérique ne se résume pas à son interface. Les écrans avec lesquels les utilisateurs interagissent ne représentent qu'une partie d'un système plus vaste, qui comprend l'architecture, les données, les performances et la logique métier.",
            "Un bon produit doit paraître simple en surface tout en restant fiable et facile à maintenir en arrière-plan.",
          ],
        },
        {
          heading: "Penser le produit dans son ensemble",
          paragraphs: [
            "L'ingénierie produit nécessite de comprendre comment les expériences frontend communiquent avec les services backend, les API, les bases de données et l'infrastructure.",
            "Cette vision globale permet de créer des solutions cohérentes visuellement, mais aussi fonctionnelles, évolutives et plus faciles à faire progresser.",
          ],
        },
        {
          heading: "La valeur d'une approche globale",
          paragraphs: [
            "Lorsque les décisions de conception et d'ingénierie sont prises ensemble, le résultat est une expérience plus cohérente. Les contraintes techniques deviennent une partie de la réflexion sur le design plutôt que des obstacles découverts à la fin.",
            "Mon approche consiste à maintenir un lien permanent entre l'expérience utilisateur, l'architecture technique et les objectifs à long terme du produit.",
          ],
        },
      ],
    },
    {
      slug: "typescript-in-modern-development",
      title: "Pourquoi TypeScript est essentiel au développement moderne",
      category: "DÉVELOPPEMENT",
      date: "2026-11-20",
      excerpt:
        "Comment le typage statique améliore la qualité du code, sa maintenabilité et la confiance lors du développement d'applications.",
      readingTime: "4 min de lecture",
      featured: true,
      content: [
        {
          heading: "Coder avec davantage de confiance",
          paragraphs: [
            "À mesure que les applications évoluent, il devient de plus en plus important de maîtriser les structures de données et leurs relations. TypeScript apporte davantage de clarté au développement JavaScript.",
            "En définissant des types et des interfaces, les développeurs peuvent détecter de nombreuses erreurs plus tôt et rendre leur code plus facile à comprendre.",
          ],
        },
        {
          heading: "Un workflow de développement plus efficace",
          paragraphs: [
            "La vérification des types, la complétion automatique de l'éditeur et des contrats de fonctions plus explicites rendent le développement quotidien plus prévisible.",
            "Ces avantages sont particulièrement utiles lorsqu'on travaille avec des API, des composants partagés et des architectures applicatives plus importantes.",
          ],
        },
        {
          heading: "Un outil, pas un substitut à une bonne conception",
          paragraphs: [
            "TypeScript ne rend pas automatiquement une application bien structurée. Une architecture claire, des noms pertinents et des abstractions réfléchies restent essentiels.",
            "Sa véritable valeur réside dans l'utilisation des types pour communiquer les intentions et faciliter la maintenance des logiciels.",
          ],
        },
      ],
    },
    {
      slug: "design-and-engineering",
      title: "À la rencontre du design et de l'ingénierie",
      category: "DESIGN & TECHNOLOGIE",
      date: "2026-11-08",
      excerpt:
        "Explorer les liens entre une conception d'interface réfléchie et les décisions techniques qui lui donnent vie.",
      readingTime: "6 min de lecture",
      featured: true,
      content: [
        {
          heading: "Deux disciplines, une seule expérience",
          paragraphs: [
            "Le design d'interface et l'ingénierie logicielle sont souvent considérés comme deux étapes distinctes. En réalité, ils s'influencent mutuellement tout au long de la création d'un produit numérique.",
            "Une décision de design peut avoir un impact sur les performances, l'accessibilité et la complexité de l'implémentation. Une décision technique peut également transformer l'expérience proposée aux utilisateurs.",
          ],
        },
        {
          heading: "Concevoir en tenant compte de l'implémentation",
          paragraphs: [
            "Comprendre le développement frontend aide les designers à concevoir des interfaces réalistes, responsives et cohérentes.",
            "Cela améliore également la communication entre le design et l'ingénierie, car les décisions peuvent être discutées avec une compréhension commune des contraintes.",
          ],
        },
        {
          heading: "Construire une meilleure culture produit",
          paragraphs: [
            "Les meilleurs résultats naissent souvent de la collaboration et des retours continus plutôt que d'un transfert strict entre les disciplines.",
            "Associer la pensée design aux compétences en ingénierie permet de créer des expériences numériques à la fois utiles et techniquement solides.",
          ],
        },
      ],
    },
  ],

  en: [
    {
      slug: "building-digital-products",
      title: "Building digital products beyond the interface",
      category: "PRODUCT ENGINEERING",
      date: "2026-12-04",
      excerpt:
        "A look at why building a great digital product requires more than designing an attractive interface.",
      readingTime: "5 min read",
      featured: true,
      content: [
        {
          heading: "More than what users see",
          paragraphs: [
            "A digital product is much more than its interface. The screens users interact with are only one part of a larger system involving architecture, data, performance and business logic.",
            "A good product needs to feel simple on the surface while remaining reliable and maintainable behind the scenes.",
          ],
        },
        {
          heading: "Thinking across the entire product",
          paragraphs: [
            "Product engineering requires understanding how frontend experiences connect to backend services, APIs, databases and infrastructure.",
            "This broader perspective helps create solutions that are not only visually consistent but also functional, scalable and easier to evolve.",
          ],
        },
        {
          heading: "The value of a holistic approach",
          paragraphs: [
            "When design and engineering decisions are considered together, the result is a more coherent experience. Technical constraints become part of the design conversation rather than obstacles discovered at the end.",
            "My approach is to keep the user experience, technical architecture and long-term product goals connected throughout development.",
          ],
        },
      ],
    },
    {
      slug: "typescript-in-modern-development",
      title: "Why TypeScript matters in modern development",
      category: "DEVELOPMENT",
      date: "2026-11-20",
      excerpt:
        "How stronger typing can improve code quality, maintainability and confidence when building applications.",
      readingTime: "4 min read",
      featured: true,
      content: [
        {
          heading: "Writing code with more confidence",
          paragraphs: [
            "As applications grow, keeping track of data structures and relationships becomes increasingly important. TypeScript adds a layer of clarity to JavaScript development.",
            "By defining types and interfaces, developers can identify many mistakes earlier and make their code easier to understand.",
          ],
        },
        {
          heading: "A better development workflow",
          paragraphs: [
            "Type checking, editor autocomplete and clearer function contracts make everyday development more predictable.",
            "These benefits are particularly useful when working with APIs, shared components and larger application architectures.",
          ],
        },
        {
          heading: "A tool, not a replacement for good design",
          paragraphs: [
            "TypeScript does not automatically make an application well structured. Clear architecture, meaningful naming and thoughtful abstractions remain essential.",
            "Its real value comes from using types to communicate intent and make software easier to maintain.",
          ],
        },
      ],
    },
    {
      slug: "design-and-engineering",
      title: "Where design meets engineering",
      category: "DESIGN & TECHNOLOGY",
      date: "2026-11-08",
      excerpt:
        "Exploring the relationship between thoughtful interface design and the technical decisions behind it.",
      readingTime: "6 min read",
      featured: true,
      content: [
        {
          heading: "Two disciplines, one experience",
          paragraphs: [
            "Interface design and software engineering are often treated as separate stages. In reality, they influence each other throughout the creation of a digital product.",
            "A design decision can affect performance, accessibility and implementation complexity. An engineering decision can also influence the experience users receive.",
          ],
        },
        {
          heading: "Designing with implementation in mind",
          paragraphs: [
            "Understanding frontend development helps designers create interfaces that are realistic, responsive and consistent.",
            "It also makes communication between design and engineering more effective because decisions can be discussed with a shared understanding of constraints.",
          ],
        },
        {
          heading: "Building a stronger product culture",
          paragraphs: [
            "The best results often come from collaboration and continuous feedback rather than a strict handoff between disciplines.",
            "Combining design thinking with engineering knowledge makes it possible to build digital experiences that are both useful and technically sound.",
          ],
        },
      ],
    },
  ],
};

/**
 * Returns journal articles in the requested language.
 */
export function getJournalArticles(
  locale: JournalLocale
): JournalArticle[] {
  return journalArticlesByLocale[locale];
}

/**
 * Returns a single article by slug and language.
 */
export function getJournalArticle(
  slug: string,
  locale: JournalLocale
): JournalArticle | undefined {
  return journalArticlesByLocale[locale].find(
    (article) => article.slug === slug
  );
}

/**
 * Keeps the original English export available
 * for files that have not yet been adapted.
 */
export const journalArticles = journalArticlesByLocale.en;