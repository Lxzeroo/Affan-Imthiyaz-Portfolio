import { readFile } from "node:fs/promises";
import ts from "typescript";

const dataFile = new URL("../src/data/projects.ts", import.meta.url);
const source = await readFile(dataFile, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const moduleUrl = "data:text/javascript;base64," + Buffer.from(outputText).toString("base64");
const { projects } = await import(moduleUrl);
const fields = ["repoUrl", "liveUrl", "caseStudyUrl"];
const destinations = new Map();
const errors = [];

for (const project of projects) {
  for (const field of fields) {
    if (!Object.hasOwn(project, field)) continue;

    const value = project[field];
    const url = typeof value === "string" ? URL.canParse(value) && new URL(value) : null;
    const label = `${project.title} (${field})`;
    if (!url || value !== value.trim() || !["http:", "https:"].includes(url.protocol)) {
      errors.push(`${label}: expected an absolute HTTP(S) URL. Omit the field until a URL is available.`);
      continue;
    }

    const labels = destinations.get(url.href) ?? [];
    labels.push(label);
    destinations.set(url.href, labels);
  }
}

await Promise.all(
  Array.from(destinations, async ([url, labels]) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      await response.body?.cancel();
      if (response.status !== 200) {
        errors.push(`${labels.join(", ")}: HTTP ${response.status} from ${response.url}`);
      }
    } catch (error) {
      errors.push(`${labels.join(", ")}: ${url} is unreachable (${error.message})`);
    }
  }),
);

if (errors.length) {
  for (const error of errors.sort()) console.error(error);
  process.exitCode = 1;
} else {
  console.log(`Checked ${destinations.size} project URLs. All returned HTTP 200.`);
}
