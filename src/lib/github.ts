import { cacheLife } from "next/cache";

export const organizationUrl = "https://github.com/NineTon9";
export const usernames = [
  "Ravindu200324511398",
  "achinthailusha",
  "dinuka03",
  "Dulmina03",
  "sisurunavod123-tech",
] as const;
export type Repository = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  archived: boolean;
};
export type Member = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string | null;
};

async function github(path: string): Promise<unknown> {
  const response = await fetch(`https://api.github.com/${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response.json();
}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
export async function getRepositories(): Promise<Repository[] | null> {
  "use cache";
  try {
    const data = await github(
      "orgs/NineTon9/repos?type=public&sort=updated&per_page=7",
    );
    if (!Array.isArray(data)) throw new Error("Invalid repositories response");
    const repositories = data.map((repo): Repository => {
      if (
        !record(repo) ||
        typeof repo.id !== "number" ||
        typeof repo.name !== "string" ||
        typeof repo.stargazers_count !== "number" ||
        typeof repo.forks_count !== "number"
      )
        throw new Error("Invalid repository");
      return {
        id: repo.id,
        name: repo.name,
        description:
          typeof repo.description === "string" ? repo.description : null,
        language: typeof repo.language === "string" ? repo.language : null,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        archived: repo.archived === true,
      };
    });
    cacheLife("hours");
    return repositories
      .filter((repo) => repo.name.toLowerCase() !== ".github")
      .slice(0, 6);
  } catch {
    cacheLife("minutes");
    return null;
  }
}
export async function getMember(login: string): Promise<Member> {
  "use cache";
  try {
    const data = await github(`users/${encodeURIComponent(login)}`);
    if (!record(data) || typeof data.login !== "string")
      throw new Error("Invalid profile");
    cacheLife("hours");
    return {
      login,
      name: typeof data.name === "string" ? data.name : null,
      bio: typeof data.bio === "string" ? data.bio : null,
      avatar_url:
        typeof data.avatar_url === "string" &&
        data.avatar_url.startsWith("https://avatars.githubusercontent.com/")
          ? data.avatar_url
          : null,
    };
  } catch {
    cacheLife("minutes");
    return { login, name: null, bio: null, avatar_url: null };
  }
}
