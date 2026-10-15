#!/usr/bin/env node

import { promises as fs } from "node:fs";
import path from "node:path";
import process from "node:process";

const repoRoot = path.resolve(import.meta.dirname, "..");
const sharedDir = path.join(repoRoot, "shared");
const pluginsDir = path.join(repoRoot, "plugins");
const pkg = JSON.parse(await fs.readFile(path.join(repoRoot, "package.json"), "utf8"));

const regions = [
  { name: "buddy", label: "US", host: "mcp.buddy.works", app: "app.buddy.works" },
  { name: "buddy-eu", label: "EU", host: "mcp.eu.buddy.works", app: "eu.buddy.works" },
  { name: "buddy-asia", label: "Asia", host: "mcp.asia.buddy.works", app: "asia.buddy.works" },
];

const author = { name: "Buddy", email: "support@buddy.works", url: "https://buddy.works" };
const keywords = ["buddy", "mcp", "ci/cd", "continuous integration", "deployment", "pipelines", "sandboxes", "devops"];
const description =
  "Run and debug Buddy pipelines, read run logs, create pipelines and preview branches in Buddy sandboxes, without leaving Cursor";

const check = process.argv.includes("--check");
const generated = new Map();

for (const region of regions) {
  const dir = path.join(pluginsDir, region.name);
  generated.set(path.join(dir, ".cursor-plugin", "plugin.json"), json(pluginManifest(region)));
  generated.set(path.join(dir, "mcp.json"), json(mcpConfig(region)));
  generated.set(path.join(dir, "README.md"), pluginReadme(region));
  for (const file of await walk(sharedDir)) {
    generated.set(path.join(dir, path.relative(sharedDir, file)), await fs.readFile(file, "utf8"));
  }
}

generated.set(path.join(repoRoot, ".cursor-plugin", "marketplace.json"), json(marketplace()));

if (check) {
  const stale = await findStale();
  if (stale.length > 0) {
    console.error("Generated files are out of date. Run `npm run build`:");
    for (const file of stale) console.error(`- ${path.relative(repoRoot, file)}`);
    process.exit(1);
  }
  console.log("Generated files are up to date.");
} else {
  await fs.rm(pluginsDir, { recursive: true, force: true });
  for (const [file, content] of generated) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, content);
  }
  console.log(`Generated ${regions.length} plugins in ${path.relative(repoRoot, pluginsDir)}/`);
}

function pluginManifest(region) {
  return {
    name: region.name,
    displayName: region.name === "buddy" ? "Buddy" : `Buddy (${region.label})`,
    version: pkg.version,
    description: `${description}. For workspaces in the ${region.label} region (${region.app}).`,
    author,
    homepage: "https://buddy.works",
    repository: "https://github.com/buddy/cursor-plugin",
    license: pkg.license,
    keywords: [...keywords, region.label.toLowerCase()],
    logo: "assets/logo.svg",
    primaryColor: "#1A86FD",
  };
}

function mcpConfig(region) {
  return {
    mcpServers: {
      [region.name]: { url: `https://${region.host}/mcp` },
    },
  };
}

function marketplace() {
  return {
    name: "buddy",
    owner: author,
    metadata: { description: "Buddy plugins for Cursor, one per Buddy region", version: pkg.version },
    plugins: regions.map((region) => ({
      name: region.name,
      source: `./plugins/${region.name}`,
      description: `Buddy for workspaces in the ${region.label} region (${region.app})`,
    })),
  };
}

function pluginReadme(region) {
  return `# Buddy for Cursor (${region.label})

Connects Cursor to [Buddy](https://buddy.works) workspaces in the ${region.label} region (\`${region.app}\`) through the hosted Buddy MCP server at \`https://${region.host}/mcp\`.

Pick the plugin that matches the address you use to open Buddy:

| Buddy address | Plugin |
| --- | --- |
${regions.map((r) => `| \`${r.app}\` | \`${r.name}\` |`).join("\n")}

## Installation

1. Open Cursor settings and select **Plugins**.
2. Select **Browse Marketplace** and search for "Buddy".
3. Select **Add to Cursor** on the plugin for your region.
4. Select **Connect** and sign in to Buddy. No API token or local install is required.

## Skills

| Skill | What it does |
| --- | --- |
| \`buddy-debug-failed-run\` | Finds the failed action in a run, reads its logs and the pipeline YAML, and proposes a fix |
| \`buddy-run-pipeline\` | Runs a pipeline for the current branch and reports the result |
| \`buddy-create-pipeline\` | Detects the stack of the repository and creates a pipeline after you approve the YAML |
| \`buddy-sandbox-preview\` | Starts the project in a Buddy sandbox and returns a preview URL |

The MCP server also exposes tools for projects, environments, targets, artifacts, variables, integrations, domains and distributions.

## Support

- Documentation: https://buddy.works/docs
- Contact: support@buddy.works
`;
}

function json(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
}

async function findStale() {
  const stale = [];
  for (const [file, content] of generated) {
    const current = await fs.readFile(file, "utf8").catch(() => null);
    if (current !== content) stale.push(file);
  }
  const existing = await walk(pluginsDir).catch(() => []);
  for (const file of existing) {
    if (!generated.has(file)) stale.push(file);
  }
  return stale;
}
