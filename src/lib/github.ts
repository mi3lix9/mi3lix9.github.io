// Fetches public repos at build time. If a GITHUB_TOKEN env var is present it
// will be used to raise the rate limit (useful in CI), but it's optional.

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
};

const USERNAME = "mi3lix9";

export async function fetchRepos(): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-build",
  };
  if (import.meta.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
      { headers }
    );

    if (!res.ok) {
      console.warn(
        `[github] request failed (${res.status}). Rendering without live repos.`
      );
      return [];
    }

    const raw = (await res.json()) as any[];

    return raw
      // Skip forks, archived, private, and the special ".github" profile repo —
      // none of these are representative project work.
      .filter(
        (r) => !r.fork && !r.archived && !r.private && r.name !== ".github"
      )
      .map(
        (r): Repo => ({
          name: r.name,
          description: r.description,
          url: r.html_url,
          homepage: r.homepage || null,
          language: r.language,
          stars: r.stargazers_count ?? 0,
          forks: r.forks_count ?? 0,
          topics: r.topics ?? [],
          updatedAt: r.updated_at,
        })
      )
      // Stars first, then most recently updated.
      .sort((a, b) => {
        if (b.stars !== a.stars) return b.stars - a.stars;
        return +new Date(b.updatedAt) - +new Date(a.updatedAt);
      });
  } catch (err) {
    console.warn("[github] fetch error, rendering without live repos:", err);
    return [];
  }
}

// Brand-ish colors for common languages (falls back to accent).
export const langColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Astro: "#ff5d01",
  Svelte: "#ff3e00",
  Shell: "#89e051",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
};
