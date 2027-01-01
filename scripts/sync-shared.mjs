#!/usr/bin/env node
/**
 * Copy shared skills, logo, license, and MCP URL into each vendor plugin folder.
 * Vendor manifests stay in the target folder and are not overwritten.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sharedDir = join(root, 'shared');
const mcp = JSON.parse(readFileSync(join(sharedDir, 'mcp.json'), 'utf8'));
const mcpUrl = mcp?.mcpServers?.ninjapipe?.url;

if (mcpUrl !== 'https://ninjapipe.app/mcp') {
  throw new Error(`shared/mcp.json must point at https://ninjapipe.app/mcp, got ${mcpUrl}`);
}

const TARGETS = [
  {
    id: 'claude',
    dir: join(root, 'plugins', 'claude'),
    mcpFile: '.mcp.json',
    mcpBody: mcp,
  },
  {
    id: 'cursor',
    dir: join(root, 'plugins', 'cursor'),
    mcpFile: 'mcp.json',
    mcpBody: {
      mcpServers: {
        ninjapipe: {
          url: mcpUrl,
        },
      },
    },
  },
];

function copyDir(from, to) {
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function writeReadme(targetDir, vendorLabel) {
  const body = `# NinjaPipe

Find contacts, log notes, create tasks, and move pipeline cards in your NinjaPipe workspace from ${vendorLabel}.

## Use it

Add the NinjaPipe plugin, connect the bundled connector, sign in to NinjaPipe, and pick one workspace. Then ask in plain language, for example: find the contact jane@acme.com, log a note that we sent the proposal, or move the Acme card on the sales pipeline to Proposal.

## Data

The plugin stores nothing. The connector sends tool arguments to your NinjaPipe workspace through ninjapipe.app. NinjaPipe reads and writes CRM records in the workspace you chose at sign-in, including names, emails, phones, notes, tasks, tags, lists, and deal fields. Access stays on that workspace.

Privacy policy: https://ninjapipe.com/privacy
`;
  writeFileSync(join(targetDir, 'README.md'), body);
}

for (const target of TARGETS) {
  if (!existsSync(target.dir)) {
    throw new Error(`Missing plugin folder: ${target.dir}`);
  }
  copyDir(join(sharedDir, 'skills'), join(target.dir, 'skills'));
  copyDir(join(sharedDir, 'assets'), join(target.dir, 'assets'));
  cpSync(join(root, 'LICENSE'), join(target.dir, 'LICENSE'));
  writeFileSync(join(target.dir, target.mcpFile), `${JSON.stringify(target.mcpBody, null, 2)}\n`);
  writeReadme(target.dir, target.id === 'claude' ? 'Claude' : 'Cursor');
}

console.log(`Synced shared plugin files into ${TARGETS.map((t) => t.id).join(', ')}`);
