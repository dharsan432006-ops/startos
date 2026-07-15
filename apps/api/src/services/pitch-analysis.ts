import fs from 'fs'
import pdfParse from 'pdf-parse'
import { prisma } from '@startos/database'
import { AIAgent, createModel, createDemoAgent, isDemoConfig } from '@startos/ai'
import type { AIProviderConfig } from '@startos/ai'
import { getStartupContext } from './startup-context'
import {
  PITCH_ANALYSIS_SYSTEM_PROMPT,
  pitchAnalysisSchema,
  type PitchAnalysisOutput,
} from '../ai/pitchdoctor'

export interface UploadResult {
  deckId: string
  filename: string
  fileSize: number
  pageCount?: number
}

export async function uploadPitchDeck(
  workspaceId: string,
  userId: string,
  file: Express.Multer.File,
): Promise<UploadResult> {
  let pageCount: number | undefined

  try {
    const dataBuffer = fs.readFileSync(file.path)
    const pdfData = await pdfParse(dataBuffer)
    pageCount = pdfData.numpages
  } catch {
    pageCount = undefined
  }

  const deck = await prisma.pitchDeck.create({
    data: {
      name: file.originalname,
      fileUrl: file.path,
      fileSize: file.size,
      mimeType: file.mimetype,
      slideCount: pageCount,
      status: 'UPLOADED',
      workspaceId,
      userId,
    },
  })

  return {
    deckId: deck.id,
    filename: file.originalname,
    fileSize: file.size,
    pageCount,
  }
}

export async function analyzePitchDeck(
  deckId: string,
  workspaceId: string,
  providerConfig?: AIProviderConfig,
): Promise<string> {
  const deck = await prisma.pitchDeck.findUnique({
    where: { id: deckId },
    include: { analyses: { orderBy: { version: 'desc' }, take: 1 } },
  })

  if (!deck) {
    throw new Error('Pitch deck not found')
  }

  await prisma.pitchDeck.update({
    where: { id: deckId },
    data: { status: 'PROCESSING' },
  })

  const dataBuffer = fs.readFileSync(deck.fileUrl)
  const pdfData = await pdfParse(dataBuffer)
  const extractedText = pdfData.text

  const { profile } = await getStartupContext(workspaceId)
  const profileContext = profile
    ? `\n\nStartup Profile Context:\n${JSON.stringify(profile, null, 2)}`
    : '\n\nNo startup profile available.'

  const prompt = `${PITCH_ANALYSIS_SYSTEM_PROMPT}\n\nDeck Text:\n${extractedText}${profileContext}`

  let analysisResult: PitchAnalysisOutput
  let aiModel = ''

  if (providerConfig && !isDemoConfig(providerConfig)) {
    const model = await createModel(providerConfig, {
      model: providerConfig.provider === 'ollama' ? 'llama3.2' : 'gemini-2.0-flash',
      temperature: 0.2,
      maxTokens: 4096,
    })
    const agent = new AIAgent(model)
    const response = await agent.complete({
      messages: [
        { role: 'system', content: 'You are PitchDoctor, an expert pitch deck analyst.' },
        { role: 'user', content: prompt },
      ],
      model: { model: '', temperature: 0.2, maxTokens: 4096 },
      structured: {
        schema: pitchAnalysisSchema.shape,
        schemaName: 'pitchAnalysis',
      },
    })

    try {
      analysisResult = pitchAnalysisSchema.parse(JSON.parse(response.content))
    } catch {
      const correctedPrompt = `The previous response was not valid JSON. Please respond with valid JSON only, matching the specified schema exactly.\n\nOriginal analysis:\n${response.content}`
      const retryResponse = await agent.complete({
        messages: [
          { role: 'system', content: 'You are PitchDoctor. Return ONLY valid JSON.' },
          { role: 'user', content: correctedPrompt },
        ],
        model: { model: '', temperature: 0.1, maxTokens: 4096 },
      })
      analysisResult = pitchAnalysisSchema.parse(JSON.parse(retryResponse.content))
    }

    aiModel = providerConfig.provider
  } else {
    const demoAgent = createDemoAgent()
    const response = await demoAgent.complete({
      messages: [
        { role: 'system', content: PITCH_ANALYSIS_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      model: { model: 'demo', temperature: 0.2, maxTokens: 4096 },
    })

    analysisResult = pitchAnalysisSchema.parse(JSON.parse(response.content))
    aiModel = 'demo'
  }

  const latest = deck.analyses[0]
  const nextVersion = latest ? latest.version + 1 : 1

  const analysis = await prisma.pitchAnalysis.create({
    data: {
      pitchDeckId: deckId,
      overallScore: analysisResult.overallScore,
      investorReadinessScore: analysisResult.investorReadinessScore,
      problemClarityScore: analysisResult.problemClarityScore,
      solutionStrengthScore: analysisResult.solutionStrengthScore,
      marketOpportunityScore: analysisResult.marketOpportunityScore,
      tractionScore: analysisResult.tractionScore,
      businessModelScore: analysisResult.businessModelScore,
      competitionScore: analysisResult.competitionScore,
      goToMarketScore: analysisResult.goToMarketScore,
      financialCredibilityScore: analysisResult.financialCredibilityScore,
      teamScore: analysisResult.teamScore,
      storytellingScore: analysisResult.storytellingScore,
      missingSlides: analysisResult.missingSlides,
      contradictions: analysisResult.contradictions,
      unsupportedClaims: analysisResult.unsupportedClaims,
      weakAssumptions: analysisResult.weakAssumptions,
      strongestSlides: analysisResult.strongestSlides,
      weakestSlides: analysisResult.weakestSlides,
      likelyInvestorQuestions: analysisResult.likelyInvestorQuestions,
      summary: analysisResult.summary,
      aiModel,
      confidenceScore: analysisResult.confidenceScore,
      version: nextVersion,
      slideFeedback: analysisResult.slideFeedback
        ? {
            create: analysisResult.slideFeedback.map((sf) => ({
              slideNumber: sf.slideNumber,
              slideTitle: sf.slideTitle,
              score: sf.score,
              strengths: sf.strengths,
              weaknesses: sf.weaknesses,
              suggestions: sf.suggestions,
              missingElements: sf.missingElements,
            })),
          }
        : undefined,
    },
    include: {
      slideFeedback: true,
    },
  })

  await prisma.pitchDeck.update({
    where: { id: deckId },
    data: { status: 'COMPLETED', slideCount: pdfData.numpages },
  })

  return analysis.id
}

export async function getPitchDecks(workspaceId: string) {
  return prisma.pitchDeck.findMany({
    where: { workspaceId },
    orderBy: { createdAt: 'desc' },
    include: {
      analyses: {
        orderBy: { version: 'desc' },
        take: 1,
        select: {
          id: true,
          overallScore: true,
          version: true,
          createdAt: true,
          aiModel: true,
          summary: true,
        },
      },
    },
  })
}

export async function getPitchAnalysis(analysisId: string) {
  return prisma.pitchAnalysis.findUnique({
    where: { id: analysisId },
    include: {
      slideFeedback: { orderBy: { slideNumber: 'asc' } },
      actionItems: true,
      evidence: true,
    },
  })
}

export async function deletePitchDeck(deckId: string) {
  const deck = await prisma.pitchDeck.findUnique({ where: { id: deckId } })
  if (!deck) throw new Error('Pitch deck not found')

  if (fs.existsSync(deck.fileUrl)) {
    fs.unlinkSync(deck.fileUrl)
  }

  await prisma.pitchDeck.delete({ where: { id: deckId } })
}

export async function getAnalysisHistory(workspaceId: string, page = 1, limit = 20) {
  const skip = (page - 1) * limit

  const [analyses, total] = await Promise.all([
    prisma.pitchAnalysis.findMany({
      where: {
        pitchDeck: { workspaceId },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      include: {
        pitchDeck: {
          select: { id: true, name: true },
        },
        actionItems: {
          where: { status: 'COMPLETED' },
          select: { id: true },
        },
      },
    }),
    prisma.pitchAnalysis.count({
      where: {
        pitchDeck: { workspaceId },
      },
    }),
  ])

  return {
    data: analyses.map((a) => ({
      id: a.id,
      deckName: a.pitchDeck.name,
      deckId: a.pitchDeck.id,
      overallScore: a.overallScore,
      version: a.version,
      aiModel: a.aiModel,
      summary: a.summary,
      completedRecommendations: a.actionItems.length,
      createdAt: a.createdAt.toISOString(),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  }
}
