---
name: buddy-run-pipeline
description: Run a Buddy pipeline for the current branch and report the result. Use when the user asks to build, test or deploy with Buddy, or to check whether their branch passes in Buddy.
---

# Run a Buddy pipeline and follow it

## When to use

- The user asks to run, build, test or deploy through Buddy
- The user wants to verify the current branch in Buddy before opening a pull request
- The user asks for the status of the latest run

## Instructions

1. Resolve the workspace and project: `list-workspaces`, then `list-projects`, matching the project to this repository's git remote. Ask when more than one fits.
2. Pick the pipeline with `list-pipelines`. Prefer the one whose trigger matches the request (tests for a branch check, a deployment pipeline for a deploy). Ask when the choice is not obvious, and always ask before running a pipeline that deploys to production.
3. Make sure the commit is on the remote. If the current branch has unpushed commits, tell the user that Buddy builds what is pushed and ask whether to push first.
4. Start the run with `run-pipeline`, passing `branch` with the current branch name (or `tag` / `pullRequest` when that is what the user asked for). It waits for the run to finish by default; for long pipelines pass `wait: false` and poll with `get-run`.
5. Report the result: status, duration and a link to the run.
6. When the run fails, continue with the `buddy-debug-failed-run` skill.

To repeat a run use `retry-run`; to stop one use `cancel-run`.
