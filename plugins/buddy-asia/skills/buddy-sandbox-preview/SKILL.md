---
name: buddy-sandbox-preview
description: Start this project in a Buddy sandbox and share a preview URL. Use when the user wants to run the app in the cloud, get a preview link for a branch, or test a change in an isolated environment.
---

# Preview the project in a Buddy sandbox

## When to use

- The user wants a shareable preview of the current branch
- The user wants to run the app or its tests in a clean cloud environment
- The user asks to start, stop or inspect a Buddy sandbox

## Instructions

1. Resolve the workspace and project: `list-workspaces`, then `list-projects`, matching the project to this repository's git remote. Ask when more than one fits.
2. Check `list-sandboxes` for a sandbox already used for this project or branch, and reuse it (`start-sandbox` when it is stopped). Otherwise create one with `create-sandbox`; pick the operating system and resources that match the stack.
3. Get the code into the sandbox. Clone the pushed branch, or upload the files the change needs with `upload-file-to-sandbox`. Tell the user that unpushed local changes are not in the sandbox unless uploaded.
4. Install dependencies and build with `execute-sandbox-command`. For long commands pass `wait: false` and read the output with `get-sandbox-command-logs`.
5. Start the app as a sandbox app with `add-sandbox-app`, so it keeps running, and read its output with `get-sandbox-app-logs` until it is ready.
6. Read the sandbox with `get-sandbox` and give the user the public endpoint URL.
7. When done, offer `stop-sandbox` to save resources. Delete the sandbox only when the user asks.
