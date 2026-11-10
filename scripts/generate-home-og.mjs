import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const url = process.env.OG_URL ?? "http://localhost:3000";

function findPlaywrightChromium() {
  const base = path.join(os.homedir(), ".cache", "ms-playwright");
  if (!existsSync(base)) return undefined;

  const revisions = readdirSync(base)
    .filter((entry) => entry.startsWith("chromium-"))
    .sort()
    .reverse();

  for (const revision of revisions) {
    const candidates = [
      path.join(base, revision, "chrome-linux64", "chrome"),
      path.join(base, revision, "chrome-linux", "chrome"),
      path.join(base, revision, "chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"),
    ];
    const match = candidates.find((candidate) => existsSync(candidate));
    if (match) return match;
  }

  return undefined;
}

const browserCandidates = [
  process.env.CHROMIUM_BIN,
  findPlaywrightChromium(),
  "chromium-browser",
  "chromium",
  "google-chrome",
  "google-chrome-stable",
].filter(Boolean);

const browser = browserCandidates.find((candidate) => {
  if (path.isAbsolute(candidate)) return existsSync(candidate);
  const result = spawnSync("which", [candidate], { encoding: "utf8" });
  return result.status === 0;
});

if (!browser) {
  console.error("No Chromium browser found. Set CHROMIUM_BIN to a Chromium binary.");
  process.exit(1);
}

const response = await fetch(url).catch(() => null);
if (!response?.ok) {
  console.error(`Could not reach ${url}. Start the app first: npm run build && npm run start`);
  process.exit(1);
}

const tempDir = mkdtempSync(path.join(os.tmpdir(), "saibal-og-"));
const screenshotPath = path.join(tempDir, "home.png");
const outputPath = path.join(process.cwd(), "public", "og", "home.png");

const result = spawnSync(
  browser,
  [
    "--headless",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--no-sandbox",
    "--no-first-run",
    "--no-default-browser-check",
    "--force-color-profile=srgb",
    "--window-size=1536,896",
    "--virtual-time-budget=8000",
    `--user-data-dir=${path.join(tempDir, "profile")}`,
    `--screenshot=${screenshotPath}`,
    url,
  ],
  { stdio: "ignore" },
);

if (result.status !== 0 || !existsSync(screenshotPath)) {
  rmSync(tempDir, { recursive: true, force: true });
  console.error("Failed to capture the homepage screenshot.");
  process.exit(result.status ?? 1);
}

mkdirSync(path.dirname(outputPath), { recursive: true });

await sharp(screenshotPath)
  .resize(1200, 630, { fit: "cover", position: "top" })
  .png({ compressionLevel: 9 })
  .toFile(outputPath);

rmSync(tempDir, { recursive: true, force: true });

console.log(`Wrote ${path.relative(process.cwd(), outputPath)}`);
