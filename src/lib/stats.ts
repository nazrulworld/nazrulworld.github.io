// Live numbers fetched once at build time. Every fetch falls back to a known
// value, so a rate limit or network error never breaks the build.

const FALLBACK_STARS: Record<string, number> = {
  'nazrulworld/fhir.resources': 544,
  'nazrulworld/fhirpath': 34,
  'nazrulworld/fhir-core': 24,
  'nazrulworld/fhirspec': 3,
  'nazrulworld/fhir-validation-service': 1,
  'nazrulworld/fhir-resource-access-control-manager': 1,
  'nazrulworld/fhir-validation-service-pyclient': 1,
};
const FALLBACK_MONTHLY_DOWNLOADS = 2_600_000;

const REQUEST_TIMEOUT_MS = 5_000;

async function getJson(url: string, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'nazrul.dk-build', ...headers },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

const ghHeaders: Record<string, string> = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

export async function getStars(repos: string[]): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  await Promise.all(
    repos.map(async (repo) => {
      try {
        out[repo] = (await getJson(`https://api.github.com/repos/${repo}`, ghHeaders)).stargazers_count;
      } catch (err) {
        console.warn(`[stats] GitHub stars fallback for ${repo}:`, err instanceof Error ? err.message : err);
        out[repo] = FALLBACK_STARS[repo] ?? 0;
      }
    }),
  );
  return out;
}

export async function getMonthlyDownloads(pkg: string): Promise<number> {
  try {
    return (await getJson(`https://pypistats.org/api/packages/${pkg}/recent`)).data.last_month;
  } catch (err) {
    console.warn(`[stats] PyPI downloads fallback for ${pkg}:`, err instanceof Error ? err.message : err);
    return FALLBACK_MONTHLY_DOWNLOADS;
  }
}

export function compact(n: number): string {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}
