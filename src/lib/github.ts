
import { cacheLife } from "next/cache";

const GITHUB_USERNAME = "josuekelly-droid";
const GITHUB_API_URL = "https://api.github.com/graphql";
const REPOSITORY_PAGE_SIZE = 20;
const LANGUAGE_PAGE_SIZE = 100;
const PINNED_REPOSITORY_LIMIT = 6;
const LANGUAGE_DISPLAY_LIMIT = 6;

type ContributionDay = {
  date: string;
  contributionCount: number;
};

type LanguageEdge = {
  size: number;
  node: {
    name: string;
    color: string | null;
  };
};

type GitHubLanguageTotals = {
  size: number;
  color: string;
};

type PinnedRepositoryNode = {
  nameWithOwner: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: {
    name: string;
    color: string | null;
  } | null;
};

type GitHubProfileResponse = {
  user: {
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
    pinnedItems: {
      nodes: PinnedRepositoryNode[];
    };
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: number;
        weeks: {
          contributionDays: ContributionDay[];
        }[];
      };
    };
  } | null;
};

type GitHubRepositoryPageResponse = {
  user: {
    repositoriesContributedTo: {
      totalCount: number;
      pageInfo: {
        hasNextPage: boolean;
        endCursor: string | null;
      };
      nodes: {
        languages: {
          edges: LanguageEdge[];
        };
      }[];
    } | null;
  } | null;
};

type GitHubResponse<T> = {
  data?: T;
  errors?: {
    message: string;
  }[];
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
  pinnedRepositories: {
    name: string;
    description: string;
    url: string;
    stars: number;
    forks: number;
    language: {
      name: string;
      color: string;
    } | null;
  }[];
  contributions: {
    year: number;
    total: number;
    weeks: {
      contributionDays: ContributionDay[];
    }[];
  };
};

const PROFILE_QUERY = `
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

      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            nameWithOwner
            description
            url
            stargazerCount
            forkCount
            primaryLanguage {
              name
              color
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

const REPOSITORIES_QUERY = `
  query ($username: String!, $after: String) {
    user(login: $username) {
      repositoriesContributedTo(
        first: 20
        after: $after
        privacy: PUBLIC
        contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]
        includeUserRepositories: true
      ) {
        totalCount

        pageInfo {
          hasNextPage
          endCursor
        }

        nodes {
          languages(
            first: 100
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
    }
  }
`;

async function fetchGitHubGraphQL<T>(
  token: string,
  query: string,
  variables: Record<string, string | null>
): Promise<GitHubResponse<T>> {
  const response = await fetch(GITHUB_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(
      `GitHub API HTTP ${response.status}: ${response.statusText}`
    );
  }

  return (await response.json()) as GitHubResponse<T>;
}

function logGraphQLErrors(
  errors: GitHubResponse<unknown>["errors"],
  context: string
) {
  if (!errors?.length) return;

  console.warn(
    `[GitHub] Réponse partielle (${context}) :`,
    errors.map((error) => error.message)
  );
}

function buildLanguages(
  totals: Map<string, GitHubLanguageTotals>
): GitHubActivityData["languages"] {
  const allLanguages = Array.from(totals.entries())
    .map(([name, language]) => ({
      name,
      color: language.color,
      size: language.size,
    }))
    .filter((language) => language.size > 0)
    .sort((a, b) => b.size - a.size);

  const totalSize = allLanguages.reduce(
    (total, language) => total + language.size,
    0
  );

  if (totalSize === 0) return [];

  const visibleLanguages = allLanguages.slice(0, LANGUAGE_DISPLAY_LIMIT);
  const remainingLanguages = allLanguages.slice(LANGUAGE_DISPLAY_LIMIT);

  const visibleSize = visibleLanguages.reduce(
    (total, language) => total + language.size,
    0
  );

  const languages = visibleLanguages.map((language) => ({
    ...language,
    percentage: (language.size / totalSize) * 100,
  }));

  if (remainingLanguages.length > 0) {
    const otherSize = totalSize - visibleSize;

    languages.push({
      name: "Other",
      color: "#8B8B8B",
      size: otherSize,
      percentage: (otherSize / totalSize) * 100,
    });
  }

  return languages;
}

export async function getGitHubActivity(): Promise<GitHubActivityData | null> {
  "use cache";

  cacheLife("hours");

  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      console.error("[GitHub] La variable GITHUB_TOKEN est introuvable.");
      return null;
    }

    const now = new Date();
    const year = now.getUTCFullYear();

    const from = new Date(Date.UTC(year, 0, 1)).toISOString();
    const to = now.toISOString();

    // 1. Profil, calendrier et repositories épinglés.
    const profileResponse =
      await fetchGitHubGraphQL<GitHubProfileResponse>(
        token,
        PROFILE_QUERY,
        {
          username: GITHUB_USERNAME,
          from,
          to,
        }
      );

    logGraphQLErrors(profileResponse.errors, "profil");

    const user = profileResponse.data?.user;

    if (!user) {
      console.error(
        "[GitHub] Impossible de récupérer le profil :",
        profileResponse.errors
      );
      return null;
    }

    // 2. Pagination de tous les repositories publics auxquels le compte contribue.
    const languageTotals = new Map<string, GitHubLanguageTotals>();

    let cursor: string | null = null;
    let repositoryTotalCount = 0;
    let hasNextPage = true;
    let completedPages = 0;

    
while (hasNextPage) {
  const repositoryResponse: GitHubResponse<GitHubRepositoryPageResponse> =
    await fetchGitHubGraphQL<GitHubRepositoryPageResponse>(
      token,
      REPOSITORIES_QUERY,
      {
        username: GITHUB_USERNAME,
        after: cursor,
      }
    );

  logGraphQLErrors(
    repositoryResponse.errors,
    `repositories, page ${completedPages + 1}`
  );

  const connection: NonNullable<
    NonNullable<GitHubRepositoryPageResponse["user"]>["repositoriesContributedTo"]
  > | null =
    repositoryResponse.data?.user?.repositoriesContributedTo ?? null;

  if (!connection) {
    console.error(
      "[GitHub] Impossible de récupérer une page de repositories."
    );
    break;
  }

  repositoryTotalCount = connection.totalCount;

  for (const repository of connection.nodes) {
    for (const edge of repository.languages.edges) {
      const languageName = edge.node.name;
      const current = languageTotals.get(languageName);

      languageTotals.set(languageName, {
        size: (current?.size ?? 0) + edge.size,
        color: edge.node.color ?? current?.color ?? "#8B8B8B",
      });
    }
  }

  completedPages += 1;
  hasNextPage = connection.pageInfo.hasNextPage;

  const nextCursor: string | null = connection.pageInfo.endCursor;

  if (hasNextPage && (!nextCursor || nextCursor === cursor)) {
    console.warn(
      "[GitHub] Pagination interrompue : curseur suivant indisponible."
    );
    break;
  }

  cursor = nextCursor;
}


    if (
      completedPages === 0 &&
      repositoryTotalCount === 0
    ) {
      console.warn(
        "[GitHub] Aucun repository public contributif n'a été récupéré."
      );
    }

    const calendar =
      user.contributionsCollection?.contributionCalendar;

    const pinnedRepositories = user.pinnedItems.nodes.map(
      (repository) => ({
        name: repository.nameWithOwner,
        description:
          repository.description || "No description provided.",
        url: repository.url,
        stars: repository.stargazerCount,
        forks: repository.forkCount,
        language: repository.primaryLanguage
          ? {
              name: repository.primaryLanguage.name,
              color:
                repository.primaryLanguage.color ?? "#8B8B8B",
            }
          : null,
      })
    );

    return {
      profile: {
        name: user.name || user.login,
        login: user.login,
        avatarUrl: user.avatarUrl,
        bio: user.bio || "Building digital products.",
        followers: user.followers.totalCount,
        following: user.following.totalCount,
        repositories: repositoryTotalCount,
      },

      languages: buildLanguages(languageTotals),

      pinnedRepositories,

      contributions: {
        year,
        total: calendar?.totalContributions ?? 0,
        weeks: calendar?.weeks ?? [],
      },
    };
  } catch (error) {
    console.error(
      "[GitHub] Impossible de récupérer les données :",
      error
    );

    return null;
  }
}
