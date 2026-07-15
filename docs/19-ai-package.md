# AI Package

## Overview

`packages/ai/` — intended to be a reusable AI module library.

Location: `packages/ai/src/`

## Files

### `index.ts`
- Re-exports all providers from `./providers`
- Exports `initializeAI()` returning `{ chat, analyze }` object

### `initialize-ai.ts`
- `initializeAI()` function
- Creates OpenAI client if `OPENAI_API_KEY` is set
- Creates Anthropic client if `ANTHROPIC_API_KEY` is set
- Returns object with:
  - `chat(provider, model, messages, options)` — sends chat completion, returns text + usage
  - `analyze(provider, model, prompt, data)` — sends analysis with system prompt, returns text + usage
- Provider selection: prefers Anthropic over OpenAI when both keys are set
- Error handling: both chat and analyze wrap in try/catch, log error, return error text
- **Development-only**: The analyze function has a `if (process.env.NODE_ENV !== 'production')` condition to log model + truncated prompt

### `providers/anthropic.ts`
- `createAnthropicProvider(apiKey)` — creates Anthropic client
- Uses `@anthropic-ai/sdk`

### `providers/openai.ts`
- `createOpenAIProvider(apiKey)` — creates OpenAI client
- Uses `openai`

### `providers/index.ts`
- Re-exports both providers

## Dependencies

- `@anthropic-ai/sdk` (^0.39.0)
- `openai` (^4.86.0)

## Usage

Only imported by:
- `apps/api/src/index.ts`: calls `initializeAI()` but **result is unused** — stored in a variable `ai` that is never referenced after assignment

## Assessment

The AI package is structurally complete but functionally dead code. The API initializes it but never invokes `.chat()` or `.analyze()` on the result.
