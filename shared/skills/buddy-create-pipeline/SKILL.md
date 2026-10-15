---
name: buddy-create-pipeline
description: Design and create a Buddy pipeline for this repository from its stack. Use when the user wants to set up CI/CD in Buddy, add a pipeline, or move a build from another CI to Buddy.
---

# Create a Buddy pipeline

## When to use

- The user wants CI/CD for this repository in Buddy
- The user wants a new pipeline (tests on push, deploy on tag, scheduled job)
- The user migrates a workflow from GitHub Actions, CircleCI, GitLab CI or Jenkins

## Instructions

1. Detect the stack from this workspace: read the manifests (`package.json`, `Dockerfile`, `go.mod`, `pom.xml`, `pyproject.toml`, …) and existing CI files (`.github/workflows/`, `.circleci/config.yml`, `.gitlab-ci.yml`, `Jenkinsfile`) to learn the build and test commands.
2. Resolve the workspace and project: `list-workspaces`, then `list-projects`, matching the project to this repository's git remote. If the project does not exist yet, offer `create-project`.
3. Check the existing pipelines with `list-pipelines`, so the new identifier does not collide and naming stays consistent. Use `get-pipeline-yaml` on one of them to follow the project's conventions.
4. Draft the pipeline YAML following Buddy conventions:
   - the resource key is the identifier (`- pipeline: my-identifier`) and `name:` is the display name,
   - the trigger matches the goal (`on: CLICK`, a push to a ref, or a schedule),
   - secrets are never written into the YAML; reference variables instead.
5. Show the YAML to the user and wait for confirmation.
6. Create it with `create-pipeline`, then offer to validate it with `run-pipeline` on the current branch.

Secret values (tokens, keys, passwords) are added in the Buddy app: `add-secret-variable` returns the page where the user enters them. Never pass a secret as a tool argument.
