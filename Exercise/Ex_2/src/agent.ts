import 'dotenv/config';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { ToolLoopAgent, stepCountIs, type ToolSet } from 'ai';

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

export function createQaAgent(tools: ToolSet) {
  if (!apiKey) throw new Error('Set GOOGLE_GENERATIVE_AI_API_KEY before starting the QA agent.');
  const google = createGoogleGenerativeAI({ apiKey });
  return new ToolLoopAgent({
    model: google('gemini-2.5-flash'),
    instructions: 'Inspect browser evidence and repository source. Report route, observed evidence, console/network issues, and proposed fixes. Never claim a WCAG or performance pass without measured evidence. Request human approval before any file mutation.',
    tools,
    stopWhen: stepCountIs(15),
  });
}

