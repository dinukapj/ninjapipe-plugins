# NinjaPipe agent plugins

Shared skills and MCP URL for NinjaPipe plugins. Claude ships first. Cursor uses the same source. ChatGPT and Grok get their own folders later.

Canonical MCP URL: `https://ninjapipe.app/mcp`

## Layout

- `shared/` — skills, logo, listing copy, MCP URL. Edit here.
- `plugins/claude/` — Claude directory layout (`.claude-plugin/plugin.json`, `.mcp.json`)
- `plugins/cursor/` — Cursor layout (`.cursor-plugin/plugin.json`, `mcp.json`)
- `scripts/sync-shared.mjs` — copies `shared/` into each target

Do not put API keys or other secrets in this repo.

## Sync

```bash
node scripts/sync-shared.mjs
```

## Add another vendor

1. Create `plugins/<vendor>/` with that host's manifest.
2. Add a target entry in `scripts/sync-shared.mjs` with the MCP filename and body that host expects.
3. Run the sync script.

GPT portable plugins use root `plugin.json` and `mcp.json`. Grok loads Agent Plugins (`plugin.json` at the plugin root) or `.cursor-plugin/plugin.json`.

## Tools

The remote server exposes the default agent profile: `find_record`, `create_contact`, `create_company`, `create_deal`, `log_note`, `create_task`, `move_pipeline_card`, `add_list_member`, `assign_tag`, `update_record`.
