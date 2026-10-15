# Buddy plugins for Cursor

[Cursor Marketplace](https://cursor.com/marketplace) plugins that connect Cursor to [Buddy](https://buddy.works) through the hosted Buddy MCP server. There is one plugin per Buddy region, because each region has its own MCP server and sign-in:

| Plugin | Buddy address | MCP server |
| --- | --- | --- |
| `buddy` | `app.buddy.works` | `https://mcp.buddy.works/mcp` |
| `buddy-eu` | `eu.buddy.works` | `https://mcp.eu.buddy.works/mcp` |
| `buddy-asia` | `asia.buddy.works` | `https://mcp.asia.buddy.works/mcp` |

Each plugin ships the MCP server definition (OAuth sign-in, no token in the config) and the same set of skills.

## Layout

```text
shared/                 source of truth: skills and logo, identical for every region
scripts/build.mjs       regions, manifests and READMEs; generates plugins/ and marketplace.json
scripts/validate.mjs    validator from cursor/plugin-template
plugins/<name>/         generated, committed (the marketplace reads it from the repo)
.cursor-plugin/marketplace.json   generated
```

Do not edit `plugins/` or `.cursor-plugin/marketplace.json` by hand. Change `shared/` or `scripts/build.mjs`, then:

```bash
npm run build   # regenerate plugins/ and marketplace.json
npm run check   # fail if generated files are stale, then run the template validator
```

## Testing locally

Copy a generated plugin into `~/.cursor/plugins/local/` (Cursor skips symlinks that point outside that folder):

```bash
mkdir -p ~/.cursor/plugins/local
rsync -a --delete plugins/buddy/ ~/.cursor/plugins/local/buddy/
```

Run **Developer: Reload Window**, open **Customize** and check that the `buddy` MCP server and the `buddy-*` skills are listed. Select **Connect** on the server and sign in to Buddy.

## Releasing

1. Bump `version` in `package.json` and run `npm run build`.
2. Run `npm run check`.
3. Submit the repository at https://cursor.com/marketplace/publish.
