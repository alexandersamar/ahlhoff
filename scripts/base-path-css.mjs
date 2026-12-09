// Runs after `next build`. Only for sub-path builds (NEXT_PUBLIC_BASE_PATH, e.g. the GitHub Pages preview): CSS url()s
// to public/ files (globals.css backgrounds, Tailwind `[mask:url(/images/…)]` classes) are root-relative and Next doesn't
// prefix them, so they get the base path here. Without NEXT_PUBLIC_BASE_PATH (the real domain) this does nothing.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (base) {
  const walk = (dir) =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : p.endsWith(".css") ? [p] : [];
    });
  let count = 0;
  for (const file of walk("out")) {
    const css = readFileSync(file, "utf8");
    const fixed = css.replace(/url\((["']?)\/(?!\/)/g, (m, q) => `url(${q}${base}/`);
    if (fixed !== css) {
      writeFileSync(file, fixed);
      count++;
    }
  }
  console.log(`base-path-css: prefixed url()s with ${base} in ${count} CSS file(s)`);
}
