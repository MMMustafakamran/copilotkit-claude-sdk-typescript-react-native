#!/usr/bin/env node
/**
 * Writes MyCopilotApp/VERSIONS.md (declared vs installed) for the Claude Agent SDK (TypeScript) + React Native harness.
 * The quickstart clip opens it in the IDE so every recording pins the versions it ran on.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const OUT = path.join(ROOT, 'MyCopilotApp', 'VERSIONS.md');

const ROWS = [
  ['MyCopilotApp', '@copilotkit/react-native'], ['MyCopilotApp', '@copilotkit/react-core'], ['MyCopilotApp', '@copilotkit/runtime'],
  ['MyCopilotApp', '@ag-ui/client'], ['MyCopilotApp', 'react-native'], ['MyCopilotApp', 'react'], ['MyCopilotApp', 'zod'],
  ['MyCopilotApp', 'expo'], ['MyCopilotApp', 'react-native-streamdown'], ['MyCopilotApp', 'react-native-worklets'],
  ['agent', '@ag-ui/claude-agent-sdk'], ['agent', '@anthropic-ai/claude-agent-sdk'], ['agent', '@anthropic-ai/sdk'],
  ['agent', '@ag-ui/core'], ['agent', '@ag-ui/encoder'], ['agent', 'express'],
];

const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };

let md = `# Installed versions (Claude Agent SDK TypeScript + React Native harness)\n\nGenerated ${new Date().toISOString().slice(0, 10)}. Node ${process.version}.\n\n| Where | Package | Declared | Installed |\n|---|---|---|---|\n`;
for (const [dir, pkg] of ROWS) {
  const manifest = readJson(path.join(ROOT, dir, 'package.json')) ?? {};
  const declared = manifest.dependencies?.[pkg] ?? manifest.devDependencies?.[pkg] ?? '(transitive)';
  const installed = readJson(path.join(ROOT, dir, 'node_modules', pkg, 'package.json'))?.version ?? '-';
  md += `| ${dir} | ${pkg} | ${declared} | ${installed} |\n`;
}
// Never fail the job: write what we have.
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, md);
console.log(`wrote ${path.relative(ROOT, OUT)}`);
