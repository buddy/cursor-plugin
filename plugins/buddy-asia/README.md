# Buddy for Cursor (Asia)

Connects Cursor to [Buddy](https://buddy.works) workspaces in the Asia region (`asia.buddy.works`) through the hosted Buddy MCP server at `https://mcp.asia.buddy.works/mcp`.

Pick the plugin that matches the address you use to open Buddy:

| Buddy address | Plugin |
| --- | --- |
| `app.buddy.works` | `buddy` |
| `eu.buddy.works` | `buddy-eu` |
| `asia.buddy.works` | `buddy-asia` |

## Installation

1. Open Cursor settings and select **Plugins**.
2. Select **Browse Marketplace** and search for "Buddy".
3. Select **Add to Cursor** on the plugin for your region.
4. Select **Connect** and sign in to Buddy. No API token or local install is required.

## Skills

| Skill | What it does |
| --- | --- |
| `buddy-debug-failed-run` | Finds the failed action in a run, reads its logs and the pipeline YAML, and proposes a fix |
| `buddy-run-pipeline` | Runs a pipeline for the current branch and reports the result |
| `buddy-create-pipeline` | Detects the stack of the repository and creates a pipeline after you approve the YAML |
| `buddy-sandbox-preview` | Starts the project in a Buddy sandbox and returns a preview URL |

The MCP server also exposes tools for projects, environments, targets, artifacts, variables, integrations, domains and distributions.

## Support

- Documentation: https://buddy.works/docs
- Contact: support@buddy.works
