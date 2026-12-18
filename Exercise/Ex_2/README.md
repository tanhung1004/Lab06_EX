# Exercise 2 — MCP and QA agent

The MCP v2 stdio server is implemented in `src/index.ts`. Run it from `Exercise/` with `npm run dev:mcp`, or run the built `Ex_2/dist/index.js` in an MCP host. It exposes `list_project_files`, `read_project_file`, and `audit_accessibility_source` as read-only tools with Zod input/output schemas. Repository paths are checked against traversal and symlink escape; diagnostic output goes to stderr.

`src/agent.ts` defines a Gemini `ToolLoopAgent` with a 15-step cap, following the repo's `AGENTS.md`. The browser MCP connector and a human approval mechanism for file writes are pending; no file-writing tool is exposed. A source audit result is only a heuristic and is not evidence of WCAG conformance.

SDK reference: [official TypeScript MCP v2 server guide](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/get-started/first-server.md).
