---
name: buddy-debug-failed-run
description: Diagnose why a Buddy pipeline run failed and propose a fix. Use when the user mentions a failing or red Buddy build, pastes a Buddy run link, or asks why CI/CD failed in Buddy.
---

# Debug a failed Buddy pipeline run

## When to use

- A Buddy pipeline run failed and the user wants to know why
- The user pastes a link to a Buddy run (`https://<buddy host>/<workspace>/<project>/pipelines/pipeline/<id>/execution/<hash>`)
- A push from this repository broke the build

## Instructions

1. Resolve the context. Every Buddy tool takes the workspace domain and the project name explicitly.
   - From a pasted link: the first two path segments are the workspace and the project. The link carries the numeric pipeline id, so call `list-pipelines` and take the `identifier` of the entry whose `id` matches.
   - Without a link: call `list-workspaces`, then `list-projects`, and match the project to this repository's git remote. Ask the user when more than one fits.
2. Find the run. Use the run from the link, or call `list-runs` for the pipeline and take the newest `FAILED` item. `runId` is the small per-pipeline number, not the hash from the link.
3. Read the run with `get-run` and note every action whose status is failed.
4. For each failed action, read `get-run-action` (exit code, `error_message`) and the tail of `get-run-action-logs` to find the actual error.
5. Read the pipeline definition with `get-pipeline-yaml` to see how the failing action is configured.
6. Cross-check with the code in this workspace: if the error points to a file, a test or a dependency in the repository, open it.
7. Explain the root cause in one or two sentences, then propose the fix:
   - a code change in this repository,
   - a pipeline YAML change (`update-pipeline`),
   - or `retry-run` when the failure is transient (network, registry rate limit, flaky infrastructure).

Do not change the pipeline, retry runs or push code without the user's confirmation.
