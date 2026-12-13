"use client";
import { GitFork, Star, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";

type Repo = { id: number; name: string; description: string | null; language: string | null; stargazers_count: number; forks_count: number; html_url: string; fork: boolean };
type User = { public_repos: number; followers: number };

export function GithubLive() {
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const u = profile.githubUser;
    Promise.all([
      fetch(`https://api.github.com/users/${u}`).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`https://api.github.com/users/${u}/repos?sort=pushed&per_page=12`).then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([usr, rp]: [User, Repo[]]) => {
        setUser(usr);
        setRepos(rp.filter((r) => !r.fork).slice(0, 4));
      })
      .catch(() => setFailed(true));
  }, []);

  if (failed) return null;
  return (
    <Reveal className="mt-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
        </span>
        <h3 className="font-mono text-sm text-muted">live from GitHub · @{profile.githubUser}</h3>
        {user && (
          <span className="ml-auto flex gap-4 font-mono text-xs text-muted">
            <span>{user.public_repos} repos</span>
            <span className="flex items-center gap-1"><Users size={12} /> {user.followers}</span>
          </span>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(repos.length ? repos : Array.from({ length: 4 })).map((r, i) =>
          r ? (
            <a key={(r as Repo).id} href={(r as Repo).html_url} target="_blank" rel="noreferrer" className="glass rounded-2xl p-4 transition hover:-translate-y-1 hover:border-a1">
              <div className="truncate font-mono text-sm font-semibold text-a2">{(r as Repo).name}</div>
              <p className="mt-2 line-clamp-2 min-h-10 text-xs text-muted">{(r as Repo).description ?? "No description yet"}</p>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted">
                {(r as Repo).language && <span>● {(r as Repo).language}</span>}
                <span className="flex items-center gap-1"><Star size={12} /> {(r as Repo).stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork size={12} /> {(r as Repo).forks_count}</span>
              </div>
            </a>
          ) : (
            <div key={i} className="glass h-28 animate-pulse rounded-2xl" />
          ),
        )}
      </div>
    </Reveal>
  );
}
