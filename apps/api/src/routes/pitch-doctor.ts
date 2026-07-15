import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'
import { workspaceGuard } from '../middleware/workspace-guard'
import { uploadPdf } from '../middleware/upload'
import {
  uploadPitchDeck,
  analyzePitchDeck,
  getPitchDecks,
  getPitchAnalysis,
  deletePitchDeck,
  getAnalysisHistory,
} from '../services/pitch-analysis'

const pitchDoctorRouter = Router()
pitchDoctorRouter.use(authenticate)

pitchDoctorRouter.post('/upload', (req: AuthRequest, res) => {
  uploadPdf(req, res, async (err) => {
    if (err) {
      const message = err instanceof Error ? err.message : 'Upload failed'
      return res.status(400).json({ error: message })
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' })
    }

    try {
      const membership = await prisma.workspaceMember.findFirst({
        where: { userId: req.userId },
      })
      if (!membership) {
        return res.status(404).json({ error: 'No workspace found' })
      }

      const result = await uploadPitchDeck(
        membership.workspaceId,
        req.userId!,
        req.file,
      )

      res.status(201).json({ success: true, data: result })
    } catch (error) {
      console.error('Upload deck error:', error)
      res.status(500).json({ error: 'Failed to upload pitch deck' })
    }
  })
})

pitchDoctorRouter.post('/decks/:deckId/analyze', async (req: AuthRequest, res) => {
  try {
    const deckId = req.params.deckId as string
    const deck = await prisma.pitchDeck.findUnique({
      where: { id: deckId },
      include: { workspace: true },
    })

    if (!deck) {
      return res.status(404).json({ error: 'Pitch deck not found' })
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: deck.workspaceId,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const providerConfig = req.body.provider
      ? { provider: req.body.provider as 'ollama' | 'google' | 'demo', apiKey: req.body.apiKey }
      : undefined

    res.json({ success: true, data: { status: 'PROCESSING', deckId: deck.id } })

    analyzePitchDeck(
      deck.id,
      deck.workspaceId,
      providerConfig,
    ).catch((err) => console.error('Background analysis error:', err))
  } catch (error) {
    console.error('Analyze deck error:', error)
    res.status(500).json({ error: 'Failed to analyze pitch deck' })
  }
})

pitchDoctorRouter.get('/decks', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const decks = await getPitchDecks(membership.workspaceId)
    res.json({ success: true, data: decks })
  } catch (error) {
    console.error('List decks error:', error)
    res.status(500).json({ error: 'Failed to list pitch decks' })
  }
})

pitchDoctorRouter.get('/decks/:deckId', async (req: AuthRequest, res) => {
  try {
    const deckId = req.params.deckId as string
    const deck = await prisma.pitchDeck.findUnique({
      where: { id: deckId },
      include: {
        analyses: {
          orderBy: { version: 'desc' },
          include: {
            slideFeedback: { orderBy: { slideNumber: 'asc' } },
            actionItems: true,
          },
        },
      },
    })

    if (!deck) {
      return res.status(404).json({ error: 'Pitch deck not found' })
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: deck.workspaceId,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ success: true, data: deck })
  } catch (error) {
    console.error('Get deck error:', error)
    res.status(500).json({ error: 'Failed to fetch pitch deck' })
  }
})

pitchDoctorRouter.delete('/decks/:deckId', async (req: AuthRequest, res) => {
  try {
    await deletePitchDeck(req.params.deckId as string)
    res.json({ success: true })
  } catch (error) {
    console.error('Delete deck error:', error)
    res.status(500).json({ error: 'Failed to delete pitch deck' })
  }
})

pitchDoctorRouter.get('/analyses/:analysisId', async (req: AuthRequest, res) => {
  try {
    const analysisId = req.params.analysisId as string
    const analysis = await getPitchAnalysis(analysisId)

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' })
    }

    const deck = await prisma.pitchDeck.findUnique({
      where: { id: analysis.pitchDeckId },
      select: { workspaceId: true },
    })

    if (!deck) {
      return res.status(404).json({ error: 'Associated deck not found' })
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: deck.workspaceId,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ success: true, data: analysis })
  } catch (error) {
    console.error('Get analysis error:', error)
    res.status(500).json({ error: 'Failed to fetch analysis' })
  }
})

pitchDoctorRouter.get('/history', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20

    const result = await getAnalysisHistory(membership.workspaceId, page, limit)
    res.json({ success: true, ...result })
  } catch (error) {
    console.error('Get history error:', error)
    res.status(500).json({ error: 'Failed to fetch analysis history' })
  }
})

pitchDoctorRouter.post('/decks/:deckId/retry', async (req: AuthRequest, res) => {
  try {
    const deckId = req.params.deckId as string
    const deck = await prisma.pitchDeck.findUnique({
      where: { id: deckId },
    })

    if (!deck) {
      return res.status(404).json({ error: 'Pitch deck not found' })
    }

    await prisma.pitchDeck.update({
      where: { id: deck.id },
      data: { status: 'PENDING' },
    })

    res.json({ success: true, data: { status: 'PENDING' } })
  } catch (error) {
    console.error('Retry error:', error)
    res.status(500).json({ error: 'Failed to retry analysis' })
  }
})

export { pitchDoctorRouter }
