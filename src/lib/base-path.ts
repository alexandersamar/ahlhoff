/**
 * Sub-path the site is served from. Empty for the real domain (ahlhoff.de at the root); set only for builds that live
 * under a sub-path, e.g. the GitHub Pages preview: `NEXT_PUBLIC_BASE_PATH=/ahlhoff npm run build` (next.config.ts
 * passes the same value to `basePath`). next/link and Next's own assets get it automatically — use `asset()` for
 * everything else that points at a file in public/ (image loader, CSS masks in `style`, the MapLibre worker).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Root-relative public path → URL that works under BASE_PATH ("/images/x.svg" → "/ahlhoff/images/x.svg"). */
export const asset = (path: string) => (path.startsWith("/") ? BASE_PATH + path : path);
