import { NextResponse } from "next/server";

const username = "ujjwalahlawat";

export async function GET() {
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
    };

    const [userRes, repoRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 }
      })
    ]);

    if (!userRes.ok || !repoRes.ok) {
      return NextResponse.json({ error: "GitHub API unavailable" }, { status: 503 });
    }

    const user = await userRes.json();
    const repos = await repoRes.json();

    const languageCount = repos.reduce((acc: Record<string, number>, repo: { language: string | null }) => {
      if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
      return acc;
    }, {});

    return NextResponse.json({
      followers: user.followers,
      publicRepos: user.public_repos,
      totalStars: repos.reduce((sum: number, repo: { stargazers_count: number }) => sum + repo.stargazers_count, 0),
      languages: languageCount,
      repos: repos.slice(0, 6)
    });
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
