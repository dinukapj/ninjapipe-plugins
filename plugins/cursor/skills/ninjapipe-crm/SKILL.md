---
name: ninjapipe-crm
description: Work with a NinjaPipe CRM workspace. Use when the user mentions NinjaPipe, a contact, company, deal, pipeline, list, tag, note, or task in their CRM, or asks to find, create, or update those records.
---

# NinjaPipe CRM

Use the NinjaPipe connector. The workspace comes from the signed-in account. Never ask for or send a workspace id.

## When to use

- Find a contact, company, deal, pipeline, or list
- Create a contact, company, or deal
- Log a note, create a task, move a pipeline card, add a list member, or assign a tag
- Update a name, email, phone, status, deal value, or company owner

## Tools

- `find_record` — one contact, company, deal, pipeline, or list. Pass `type` and `query` (email, slug, exact name, or id).
- `create_contact`, `create_company`, `create_deal` — create from a name. Optional email, phone, and a related company or contact.
- `log_note` — note on a contact.
- `create_task` — task, with optional contact, due date, and assignee.
- `move_pipeline_card` — move a card to a stage by name.
- `add_list_member` — add a contact to a list.
- `assign_tag` — assign a tag by name.
- `update_record` — update scalar fields on a contact, company, or deal.

## Instructions

1. Look up people and records by email, slug, or exact name. Do not ask the user for a UUID unless the tool returned one.
2. If a tool returns `AMBIGUOUS`, show the candidates and ask which one. Do not write on an ambiguous match.
3. If a tool returns `NOT_FOUND`, say so and ask for a better identifier.
4. If `create_contact` returns `DUPLICATE_EMAIL`, do not create a second contact. Find the existing one.
5. Every write needs a new `idempotency_key`. Reuse a key only to retry the same action with the same body.
6. Reply with the short result: name, email, status, and what changed. Do not paste the full tool payload.
7. If the connector is missing or returns 401, ask the user to connect NinjaPipe and sign in.
