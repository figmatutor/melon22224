---
name: Figma MCP availability
description: The Figma MCP server is configured but its tools may not be exposed to the figma-implementer agent session; how to detect and handle this
type: reference
---

The Figma MCP server is registered in `~/.claude.json` (`figma`, http transport, `https://mcp.figma.com/mcp`) and `claude mcp list` reports it "Connected". However, in at least one figma-implementer agent run the Figma tools (`get_design_context`, `get_screenshot`, `get_code`, `get_metadata`, Code Connect tools) were NOT available — every call returned `Error: No such tool available: mcp__figma__...`. Tried name variants: `mcp__figma__get_design_context`, `mcp__figma__get_code`, `mcp__claude_ai_Figma__get_design_context` — all failed.

**Why:** The MCP server connection at the CLI level does not guarantee the tools are surfaced into a given agent's tool set; sub-agents may run with a restricted tool list.

**How to apply:** At the start of a Figma implementation task, try the MCP call once. If it returns "No such tool available", do NOT keep retrying name variants — report the blocker clearly to the parent agent: state that the Figma MCP tools are not reachable from this session, that the design content (layout, sections, images, exact tokens) therefore cannot be read, and that someone needs to either (a) run the MCP call from the main session and paste the output, or (b) re-invoke the agent once the tools are available. Still deliver everything that does NOT depend on Figma: existing component inventory, token table summary, current `src/pages/Page.tsx` analysis, and the file list that would be touched.
