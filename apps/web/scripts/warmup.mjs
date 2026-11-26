const requestTimeout = 60_000;

const readOrigin = () => {
  const value = process.env.WARMUP_ORIGIN?.trim();

  if (!value || !URL.canParse(value)) {
    throw new Error("Environment variable WARMUP_ORIGIN must be an absolute URL");
  }

  return new URL(value);
};

const request = (url) => fetch(url, { redirect: "follow", signal: AbortSignal.timeout(requestTimeout) });

const readSitemapPaths = async (origin) => {
  const response = await request(new URL("/sitemap.xml", origin));

  if (!response.ok) {
    throw new Error(`The sitemap answered ${response.status}`);
  }

  const xml = await response.text();

  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, location]) => {
    const { pathname, search } = new URL(location.trim().replaceAll("&amp;", "&"));

    return `${pathname}${search}`;
  });
};

const warm = async (origin, path) => {
  const startedAt = performance.now();

  try {
    const response = await request(new URL(path, origin));
    const duration = Math.round(performance.now() - startedAt);

    console.log(`${response.status} ${path} ${duration} ms`);

    return response.ok;
  } catch (error) {
    console.error(`failed ${path}: ${error instanceof Error ? error.message : String(error)}`);

    return false;
  }
};

const origin = readOrigin();
const paths = await readSitemapPaths(origin);
let failed = 0;

for (const path of paths) {
  if (!(await warm(origin, path))) {
    failed += 1;
  }
}

console.log(`Warmed ${paths.length - failed} of ${paths.length} pages at ${origin.origin}`);

if (failed > 0) {
  process.exitCode = 1;
}
