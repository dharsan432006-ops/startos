import type { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { HumanMessage, SystemMessage } from '@langchain/core/messages'
import type { AICompletionRequest, AICompletionResponse, AIStructuredCompletionRequest } from '../types'

export class AIAgent {
  private model: BaseChatModel

  constructor(model: BaseChatModel) {
    this.model = model
  }

  async complete(request: AICompletionRequest): Promise<AICompletionResponse> {
    const messages = request.messages.map((msg) => {
      if (msg.role === 'system') {
        return new SystemMessage(msg.content)
      }
      return new HumanMessage(msg.content)
    })

    const response = await this.model.invoke(messages)

    return {
      content: response.content.toString(),
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    }
  }

  async completeStructured<T>(request: AIStructuredCompletionRequest): Promise<T> {
    const systemMsg = request.messages.find((m) => m.role === 'system')
    const formatInstruction = `\n\nYou must respond with valid JSON matching this schema:\n${JSON.stringify(request.structured.schema, null, 2)}\n\nRespond with ONLY the JSON object, no other text.`

    const messages = [
      ...(systemMsg ? [new SystemMessage(systemMsg.content + formatInstruction)] : []),
      ...request.messages
        .filter((m) => m.role !== 'system')
        .map((msg) => (msg.role === 'user' ? new HumanMessage(msg.content) : new HumanMessage(msg.content))),
    ]

    const response = await this.model.invoke(messages)
    const text = response.content.toString()

    try {
      const parsed = JSON.parse(text)
      return parsed as T
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]) as T
      }
      throw new Error('Failed to parse structured output from AI response')
    }
  }

  async *stream(request: AICompletionRequest): AsyncGenerator<string> {
    const messages = request.messages.map((msg) => {
      if (msg.role === 'system') {
        return new SystemMessage(msg.content)
      }
      return new HumanMessage(msg.content)
    })

    const stream = await this.model.stream(messages)

    for await (const chunk of stream) {
      if (chunk.content) {
        yield chunk.content.toString()
      }
    }
  }
}
