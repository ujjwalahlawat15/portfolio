"use client";

import { useEffect, useState } from "react";

type GithubData = {
  followers: number;
  publicRepos: number;
  totalStars: number;
  languages: Record<string, number>;
};

export function GithubStats() {
  const [data, setData] = useState<GithubData | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : null))
      .then(setData)
      .catch(() => setData(null));
  }, []);

  if (!data) return null;

  return (
    <section className="container py-14">
      <h3 className="section-title">GitHub Snapshot</h3>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="glass rounded-2xl p-6"><p className="text-2xl font-semibold">{data.publicRepos}</p><p className="text-sm text-muted-foreground">Public Repositories</p></div>
        <div className="glass rounded-2xl p-6"><p className="text-2xl font-semibold">{data.followers}</p><p className="text-sm text-muted-foreground">Followers</p></div>
        <div className="glass rounded-2xl p-6"><p className="text-2xl font-semibold">{data.totalStars}</p><p className="text-sm text-muted-foreground">Total Stars</p></div>
      </div>
      <div className="mt-4 glass rounded-2xl p-6">
        <p className="text-sm text-muted-foreground">Top Languages</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(data.languages)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([language, count]) => (
              <span key={language} className="rounded-full border border-white/20 px-3 py-1 text-xs">
                {language} ({count})
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
