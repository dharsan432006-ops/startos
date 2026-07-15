import { initChatModel } from 'langchain/chat_models/universal'
import { ChatOpenAI } from '@langchain/openai'
import { ChatAnthropic } from '@langchain/anthropic'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import type { BaseChatModel } from '@langchain/core/language_models/chat_models'
import type { AIProviderConfig, ModelConfig } from '../types'
import { DemoAIAgent } from '../agents/demo'

export async function createModel(
  providerConfig: AIProviderConfig,
  modelConfig: ModelConfig,
): Promise<BaseChatModel> {
  const { provider, apiKey, baseUrl } = providerConfig
  const { model, temperature = 0.7, maxTokens, topP, streaming = false } = modelConfig

  switch (provider) {
    case 'demo':
      return new DemoAIAgent() as unknown as BaseChatModel

    case 'openai':
      return new ChatOpenAI({
        model,
        apiKey: apiKey || process.env.OPENAI_API_KEY,
        temperature,
        maxTokens,
        topP,
        streaming,
      })

    case 'anthropic':
      return new ChatAnthropic({
        model,
        apiKey: apiKey || process.env.ANTHROPIC_API_KEY,
        temperature,
        maxTokens,
        topP,
        streaming,
      })

    case 'google':
      return new ChatGoogleGenerativeAI({
        model,
        apiKey: apiKey || process.env.GOOGLE_API_KEY,
        temperature,
        streaming,
      })

    case 'ollama':
      return (await initChatModel(model, {
        modelProvider: 'ollama',
        temperature,
        maxTokens,
        streaming,
      })) as BaseChatModel

    default:
      throw new Error(`Unsupported AI provider: ${provider}`)
  }
}

export function createDemoAgent(): DemoAIAgent {
  return new DemoAIAgent()
}
