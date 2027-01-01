# NinjaPipe listing copy

Use this file as the source for plugin READMEs and directory forms. Vendor folders may wrap it, but the facts stay here.

## Name

NinjaPipe

## One-liner

Find contacts, log notes, create tasks, and move pipeline cards in your NinjaPipe workspace.

## Description

NinjaPipe is a CRM. This plugin connects Claude, Cursor, and later ChatGPT and Grok to one NinjaPipe workspace through the remote MCP server at https://ninjapipe.app/mcp. After you sign in and pick a workspace, the assistant can find a contact, company, deal, pipeline, or list by email, slug, or name; create contacts, companies, and deals; log a note; create a task; move a pipeline card; add a contact to a list; assign a tag; and update scalar fields.

## Data handling

The plugin itself stores nothing. The bundled connector sends the signed-in user's requests to ninjapipe.app. NinjaPipe reads and writes CRM records in the workspace chosen at sign-in: names, emails, phones, notes, tasks, tags, lists, and deal fields. Access stays on that workspace. NinjaPipe does not receive the Claude conversation except for the tool arguments needed to complete the request.

Privacy policy: https://ninjapipe.com/privacy
Support: support@ninjapipe.com
Docs: https://docs.ninjapipe.app/docs/features/mcp-ai-assistants
