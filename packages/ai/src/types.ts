export interface AIProviderConfig {
  provider: 'openai' | 'anthropic' | 'google' | 'ollama' | 'demo'
  apiKey?: string
  baseUrl?: string
}

export function isDemoConfig(config: AIProviderConfig): boolean {
  return config.provider === 'demo'
}

export interface StructuredOutputConfig {
  schema: Record<string, unknown>
  schemaName: string
  schemaDescription?: string
}

export interface ModelConfig {
  model: string
  temperature?: number
  maxTokens?: number
  topP?: number
  streaming?: boolean
}

export interface AICompletionRequest {
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[]
  model: ModelConfig
  stream?: boolean
  tools?: unknown[]
  structured?: StructuredOutputConfig
}

export interface AIStructuredCompletionRequest extends AICompletionRequest {
  structured: StructuredOutputConfig
}

export interface AICompletionResponse {
  content: string
  toolCalls?: unknown[]
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

export interface EmbeddingConfig {
  provider: 'openai' | 'google' | 'ollama'
  model: string
}

export interface RAGConfig {
  chunkSize: number
  chunkOverlap: number
  topK: number
  embeddingConfig: EmbeddingConfig
}

export interface DemoScenario {
  type: 'pitch-analysis' | 'readiness-score' | 'recommendations' | 'investor-questions' | 'general'
  context?: Record<string, unknown>
}
