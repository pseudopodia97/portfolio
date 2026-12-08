import snapshot from "./github-snapshot.json";
import { GITHUB_USER } from "./content";

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  pushedAt: string;
  homepage: string | null;
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  homepage: string | null;
  fork: boolean;
  private: boolean;
};

/**
 * Sarthak's own public repositories, most recently updated first. Forks are left out.
 * The list is read from GitHub when the site builds and refreshed at most once a day.
 * If GitHub can't be reached or is rate-limiting, the saved snapshot is used instead.
 */
export async function getRepos(): Promise<Repo[]> {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86400 },
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const repos: ApiRepo[] = await response.json();
    return repos
      .filter((repo) => !repo.fork && !repo.private)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        pushedAt: repo.pushed_at,
        homepage: repo.homepage || null,
      }));
  } catch {
    return snapshot;
  }
}
