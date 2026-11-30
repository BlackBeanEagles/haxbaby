import { routes } from './content.ts';

/** Compare short route names; cap input before scoring untrusted URL paths. */
export function editDistance(left: string, right: string): number {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= right.length; j++) {
      const above = row[j];
      row[j] = Math.min(above + 1, row[j - 1] + 1, diagonal + Number(left[i - 1] !== right[j - 1]));
      diagonal = above;
    }
  }
  return row[right.length];
}

function normalize(value: string): string {
  let decoded = value.slice(0, 128);
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    /* A malformed URL can still get home. */
  }
  return decoded.toLowerCase().replace(/^\/+|\/+$/g, '');
}

export function suggestRoute(path: string) {
  const candidate = normalize(path);
  const best = routes
    .slice(1)
    .map((route) => ({ route, distance: editDistance(candidate, normalize(route.href)) }))
    .sort((a, b) => a.distance - b.distance)[0];
  // A random missing path should not produce a confident, unrelated suggestion.
  const limit = Math.min(2, Math.floor(candidate.length / 3));
  return best && best.distance <= limit ? best.route : routes[0];
}

export function searchRoutes(query: string) {
  const normalized = normalize(query.trim());
  if (!normalized) return routes;
  return routes.filter(
    (route) =>
      `${route.title} ${route.href} ${route.description}`.toLowerCase().includes(normalized) ||
      (normalized.length >= 4 && editDistance(normalized, normalize(route.href)) <= 2),
  );
}
