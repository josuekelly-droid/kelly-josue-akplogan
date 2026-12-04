
import { cacheLife } from "next/cache";

const GITHUB_USERNAME = "josuekelly-droid";

type ContributionDay = {
  date: string;
  contributionCount: number;
};

type GitHubProfile = {
  name: string | null;
  login: string;
  avatarUrl: string;
  bio: string | null;
  followers: {
    totalCount: number;
  };
  following: {
    totalCount: number;
  };
  repositories: {
    totalCount: number;
    nodes: {
      languages: {
        edges: {
          size: number;
          node: {
            name: string;
            color: string | null;
          };
        }[];
      };
    }[];
  };
  contributionsCollection: {
    contributionCalendar: {
      totalContributions: number;
      weeks: {
        contributionDays: ContributionDay[];
      }[];
    };
  };
};

type GitHubResponse = {
  data?: {
    user: GitHubProfile | null;
  };
  errors?: { message: string }[];
};

export type GitHubActivityData = {
  profile: {
    name: string;
    login: string;
    avatarUrl: string;
    bio: string;
    followers: number;
    following: number;
    repositories: number;
  };
  languages: {
    name: string;
    color: string;
    size: number;
    percentage: number;
  }[];
  contributions: {
    year: number;
    total: number;
    weeks: {
      contributionDays: ContributionDay[];
    }[];
  };
};

const QUERY = `
  query ($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      name
      login
      avatarUrl
      bio
      followers {
        totalCount
      }
      following {
        totalCount
      }
      repositories(
        first: 100
        privacy: PUBLIC
        ownerAffiliations: OWNER
      ) {
        totalCount
        nodes {
          languages(
            first: 10
            orderBy: { field: SIZE, direction: DESC }
          ) {
            edges {
              size
              node {
                name
                color
              }
            }
          }
        }
      }
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

export async function getGitHubActivity(): Promise<GitHubActivityData | null> {
  "use cache";

  cacheLife("hours");

  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      console.error("GITHUB_TOKEN est introuvable.");
      return null;
    }

    const now = new Date();
    const year = now.getUTCFullYear();

    const from = new Date(Date.UTC(year, 0, 1)).toISOString();
    const to = now.toISOString();

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          username: GITHUB_USERNAME,
          from,
          to,
        },
      }),
    });

    if (!response.ok) {
      console.error("Erreur API GitHub :", response.status);
      return null;
    }

    const result: GitHubResponse = await response.json();

    if (result.errors || !result.data?.user) {
      console.error("Erreur GitHub :", result.errors);
      return null;
    }

    const user = result.data.user;

    const languageTotals = new Map<
      string,
      { size: number; color: string }
    >();

    for (const repository of user.repositories.nodes) {
      for (const edge of repository.languages.edges) {
        const current = languageTotals.get(edge.node.name);

        languageTotals.set(edge.node.name, {
          size: (current?.size ?? 0) + edge.size,
          color: edge.node.color ?? "#8B8B8B",
        });
      }
    }

    const totalLanguageSize = Array.from(languageTotals.values()).reduce(
      (total, language) => total + language.size,
      0
    );

    const languages = Array.from(languageTotals.entries())
      .map(([name, language]) => ({
        name,
        color: language.color,
        size: language.size,
        percentage:
          totalLanguageSize > 0
            ? (language.size / totalLanguageSize) * 100
            : 0,
      }))
      .sort((a, b) => b.size - a.size)
      .slice(0, 6);

    const calendar = user.contributionsCollection.contributionCalendar;

    return {
      profile: {
        name: user.name || user.login,
        login: user.login,
        avatarUrl: user.avatarUrl,
        bio: user.bio || "Building digital products.",
        followers: user.followers.totalCount,
        following: user.following.totalCount,
        repositories: user.repositories.totalCount,
      },
      languages,
      contributions: {
        year,
        total: calendar.totalContributions,
        weeks: calendar.weeks,
      },
    };
  } catch (error) {
    console.error("Impossible de récupérer les données GitHub :", error);
    return null;
  }
}
