import { realpath, readdir, readFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { McpServer } from '@modelcontextprotocol/server';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const ignored = new Set(['.git', 'node_modules', 'dist', 'coverage', '.next']);

async function safeFile(path: string): Promise<string> {
  const candidate = resolve(repoRoot, path);
  const relativePath = relative(repoRoot, candidate);
  if (relativePath === '..' || relativePath.startsWith(`..${sep}`) || relativePath.startsWith(sep)) {
    throw new Error('Path must stay inside the repository.');
  }
  const realPath = await realpath(candidate);
  if (realPath !== repoRoot && !realPath.startsWith(`${repoRoot}${sep}`)) {
    throw new Error('Symlink target must stay inside the repository.');
  }
  const segments = relative(repoRoot, realPath).split(sep);
  if (segments.some((segment) => segment === '.git' || segment === 'node_modules' || segment === '.env' || segment.startsWith('.env.'))) {
    throw new Error('Secrets and dependency files are outside the tool scope.');
  }
  return realPath;
}

async function walk(dir: string, results: string[], max: number): Promise<void> {
  if (results.length >= max) return;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.name === '.env' || entry.name.startsWith('.env.')) continue;
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await walk(path, results, max);
    else if (entry.isFile()) results.push(relative(repoRoot, path).replaceAll(sep, '/'));
    if (results.length >= max) return;
  }
}

export function createMcpServer() {
  const server = new McpServer({ name: 'lab6-repository-tools', version: '1.0.0' });
  server.registerTool('list_project_files', {
    description: 'List tracked-style project files under a repository-relative directory. Read only.',
    inputSchema: z.object({ directory: z.string().default('.'), limit: z.number().int().min(1).max(200).default(80) }),
    outputSchema: z.object({ files: z.array(z.string()), truncated: z.boolean() }),
  }, async ({ directory, limit }) => {
    try {
      const base = directory === '.' ? repoRoot : await safeFile(directory);
      const files: string[] = [];
      await walk(base, files, limit + 1);
      const truncated = files.length > limit;
      return { structuredContent: { files: files.slice(0, limit), truncated } };
    } catch (error) {
      return { isError: true, content: [{ type: 'text', text: error instanceof Error ? error.message : 'Could not list files.' }] };
    }
  });

  server.registerTool('read_project_file', {
    description: 'Read a UTF-8 text file using a repository-relative path. Read only; paths cannot escape the repository.',
    inputSchema: z.object({ path: z.string().min(1).max(300), maxChars: z.number().int().min(1).max(20000).default(12000) }),
    outputSchema: z.object({ path: z.string(), content: z.string(), truncated: z.boolean() }),
  }, async ({ path, maxChars }) => {
    try {
      const target = await safeFile(path);
      const content = await readFile(target, 'utf8');
      return { structuredContent: { path, content: content.slice(0, maxChars), truncated: content.length > maxChars } };
    } catch (error) {
      return { isError: true, content: [{ type: 'text', text: error instanceof Error ? error.message : 'Could not read file.' }] };
    }
  });

  server.registerTool('audit_accessibility_source', {
    description: 'Find common accessibility issues in one source file. This is a heuristic, not a WCAG conformance result.',
    inputSchema: z.object({ path: z.string().min(1).max(300) }),
    outputSchema: z.object({ path: z.string(), findings: z.array(z.string()), inspectedChars: z.number() }),
  }, async ({ path }) => {
    try {
      const source = await readFile(await safeFile(path), 'utf8');
      const findings: string[] = [];
      if (/<img\b(?![^>]*\balt\s*=)[^>]*>/i.test(source)) findings.push('Image element appears to lack an alt attribute.');
      if (/<button\b(?![^>]*\btype\s*=)[^>]*>/i.test(source)) findings.push('Button appears to lack an explicit type.');
      if (/<input\b(?![^>]*\btype\s*=)[^>]*>/i.test(source)) findings.push('Input appears to lack an explicit type.');
      if (/<label\b[^>]*>\s*<input\b/i.test(source) === false && /<input\b/i.test(source) && !/<label\b[^>]*\bhtmlFor\s*=/.test(source)) {
        findings.push('Could not find an explicit htmlFor label association; review manually.');
      }
      return { structuredContent: { path, findings, inspectedChars: source.length } };
    } catch (error) {
      return { isError: true, content: [{ type: 'text', text: error instanceof Error ? error.message : 'Could not audit file.' }] };
    }
  });
  return server;
}
