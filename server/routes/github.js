const express = require('express');

const router = express.Router();

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'rakeshkumar-mandal';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

let cache = {
  data: null,
  expiresAt: 0,
};

function getHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-mern-app',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

// GET /api/github — Fetch and cache real GitHub profile & repo stats
router.get('/', async (req, res) => {
  const now = Date.now();
  if (cache.data && now < cache.expiresAt) {
    return res.json({ success: true, cached: true, data: cache.data });
  }

  try {
    const headers = getHeaders();
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API error: user=${userRes.status}, repos=${reposRes.status}`);
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    const ownRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];

    let totalStars = 0;
    let totalForks = 0;
    let totalOpenIssues = 0;
    const langCounts = {};

    for (const repo of ownRepos) {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
      totalOpenIssues += repo.open_issues_count || 0;
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }

    const totalLangRepos = Object.values(langCounts).reduce((sum, n) => sum + n, 0);
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        pct: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
      }));

    const topRepos = [...ownRepos]
      .sort((a, b) => (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at)))
      .slice(0, 3)
      .map((r) => ({
        name: r.name,
        description: r.description || 'No description provided.',
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        language: r.language || 'Code',
        url: r.html_url,
      }));

    const data = {
      username: user.login,
      profileUrl: user.html_url,
      publicRepos: user.public_repos || 0,
      followers: user.followers || 0,
      following: user.following || 0,
      totalStars,
      totalForks,
      totalOpenIssues,
      languages,
      topRepos,
      updatedAt: new Date().toISOString(),
    };

    cache = {
      data,
      expiresAt: now + CACHE_TTL_MS,
    };

    return res.json({ success: true, cached: false, data });
  } catch (err) {
    console.error('GitHub API fetch failed:', err.message);

    if (cache.data) {
      return res.json({ success: true, cached: true, stale: true, data: cache.data });
    }

    return res.status(502).json({
      success: false,
      message: 'Unable to fetch GitHub stats right now.',
    });
  }
});

module.exports = router;
