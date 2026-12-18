import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createMcpServer } from './tools.js';

void serveStdio(createMcpServer);
process.stderr.write('Lab 6 MCP tools ready on stdio.\n');
