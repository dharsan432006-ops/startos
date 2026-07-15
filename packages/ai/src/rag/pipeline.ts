import type { RAGConfig } from '../types'
import { createEmbeddings } from '../embeddings/provider'

export function createRAGPipeline(config: RAGConfig) {
  const embeddings = createEmbeddings(config.embeddingConfig)

  return {
    async ingest(text: string) {
      const chunks = chunkText(text, config.chunkSize, config.chunkOverlap)
      const vectors = await embeddings.embedDocuments(chunks)
      return { chunks, vectors }
    },

    async retrieve(query: string) {
      const queryVector = await embeddings.embedQuery(query)
      return queryVector
    },

    async generateContext(query: string, documents: string[]) {
      const results = documents.slice(0, config.topK)
      return results.join('\n\n')
    },
  }
}

function chunkText(text: string, size: number, overlap: number): string[] {
  const chunks: string[] = []
  let i = 0

  while (i < text.length) {
    const end = Math.min(i + size, text.length)
    chunks.push(text.slice(i, end))
    i += size - overlap
  }

  return chunks
}
