// MapLibre's web worker can't be resolved through the Next/Turbopack bundle, so it is served as a static file
// (see setWorkerUrl in src/components/ContactMap.tsx). Runs before `dev` and `build`; output is git-ignored.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("public/vendor", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "public/vendor/maplibre-gl-worker.mjs");
