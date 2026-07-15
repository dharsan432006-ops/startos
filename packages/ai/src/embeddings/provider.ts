import { OpenAIEmbeddings } from '@langchain/openai'
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai'
import type { EmbeddingConfig } from '../types'

export function createEmbeddings(config: EmbeddingConfig) {
  switch (config.provider) {
    case 'openai':
      return new OpenAIEmbeddings({
        model: config.model,
        apiKey: process.env.OPENAI_API_KEY,
      })

    case 'google':
      return new GoogleGenerativeAIEmbeddings({
        model: config.model,
        apiKey: process.env.GOOGLE_API_KEY,
      })

    case 'ollama':
      return new OpenAIEmbeddings({
        configuration: {
          baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
        },
      })

    default:
      throw new Error(`Unsupported embedding provider: ${config.provider}`)
  }
}
