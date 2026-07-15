export { createModel, createDemoAgent } from './providers/factory'
export { createRAGPipeline } from './rag/pipeline'
export { createEmbeddings } from './embeddings/provider'
export { AIAgent } from './agents/base'
export { DemoAIAgent } from './agents/demo'
export type {
  AIProviderConfig,
  ModelConfig,
  AICompletionRequest,
  AICompletionResponse,
  AIStructuredCompletionRequest,
  StructuredOutputConfig,
  DemoScenario,
} from './types'
export { isDemoConfig } from './types'
