import Image from "next/image";
import { Code2, GitFork, GitBranch, Star, UserRound } from "lucide-react";
import {
  getMember,
  getRepositories,
  organizationUrl,
  usernames,
} from "@/lib/github";
import { ExternalLink } from "./ui";

export async function Projects() {
  const repositories = await getRepositories();
  if (!repositories || repositories.length === 0)
    return (
      <div className="empty-state" role="status">
        <GitBranch size={30} />
        <h3>
          {repositories
            ? "The next idea starts here."
            : "Our work lives in the open."}
        </h3>
        <p>
          {repositories
            ? "There are no featured public projects to display yet. Follow our journey on GitHub."
            : "We couldn’t load repositories right now. Explore our public work directly on GitHub."}
        </p>
        <ExternalLink href={`${organizationUrl}?tab=repositories`}>
          Explore GitHub
        </ExternalLink>
      </div>
    );
  return (
    <div className="project-grid">
      {repositories.map((repo, index) => (
        <article className="project-card" key={repo.id}>
          <div className="project-art" aria-hidden="true">
            <span className="project-index">REPOSITORY / 0{index + 1}</span>
            <Code2 className="project-symbol" strokeWidth={0.7} />
            <div className="code-line line-one" />
            <div className="code-line line-two" />
            <div className="code-line line-three" />
            <span className="project-art-label">NINETAN9 · OPEN SOURCE</span>
          </div>
          <div className="project-content">
            <div className="project-title">
              <h3>
                <a
                  href={`${organizationUrl}/${encodeURIComponent(repo.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repo.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <span className="pill">
                {repo.archived ? "Archived" : "Public"}
              </span>
            </div>
            <p>
              {repo.description ||
                "Explore the source, documentation, and latest updates on GitHub."}
            </p>
            <div className="repo-meta">
              <span>
                <i />
                {repo.language || "Language not specified"}
              </span>
              <span>
                <Star size={13} />
                {repo.stargazers_count}
                <span className="sr-only"> stars</span>
              </span>
              <span>
                <GitFork size={13} />
                {repo.forks_count}
                <span className="sr-only"> forks</span>
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
export async function Team() {
  const members = await Promise.all(usernames.map(getMember));
  return (
    <div className="team-grid">
      {members.map((member, index) => (
        <article className="member-card" key={member.login}>
          <div className="member-portrait">
            {member.avatar_url ? (
              <Image
                src={member.avatar_url}
                alt=""
                width={240}
                height={240}
                sizes="(max-width: 600px) 50vw, 240px"
              />
            ) : (
              <UserRound size={72} strokeWidth={0.8} />
            )}
            <span className="member-number">0{index + 1}</span>
            <span className="portrait-corner" />
          </div>
          <div className="member-info">
            <h3>{member.name || member.login}</h3>
            <p className="member-handle">@{member.login}</p>
            {member.bio && <p className="member-bio">{member.bio}</p>}
            <ExternalLink href={`https://github.com/${member.login}`}>
              <GitBranch size={14} aria-hidden="true" /> GitHub profile
              <span className="sr-only"> for {member.login}</span>
            </ExternalLink>
          </div>
        </article>
      ))}
    </div>
  );
}
export function DataSkeleton({ kind }: { kind: "projects" | "team" }) {
  return (
    <div className={`skeleton-grid ${kind}`} role="status">
      <span className="sr-only">Loading {kind} from GitHub</span>
      {Array.from({ length: kind === "team" ? 5 : 2 }, (_, i) => (
        <div key={i} className="skeleton-card" />
      ))}
    </div>
  );
}
