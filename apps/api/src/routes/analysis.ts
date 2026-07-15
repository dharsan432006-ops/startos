import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'
import { calculateReadinessScore, getScoreHistory } from '../services/readiness-score'

const analysisRouter = Router()
analysisRouter.use(authenticate)

analysisRouter.post('/:module', async (req: AuthRequest, res) => {
  const module = req.params.module as string
  const { input } = req.body

  try {
    const result = await prisma.analysisResult.create({
      data: {
        module: module.toUpperCase().replace(/-/g, '_') as any,
        status: 'PENDING',
        input: input || {},
        userId: req.userId!,
      },
    })

    res.status(201).json({ success: true, data: result })
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ error: 'Failed to start analysis' })
  }
})

analysisRouter.get('/', async (req: AuthRequest, res) => {
  try {
    const results = await prisma.analysisResult.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    res.json({ success: true, data: results })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analyses' })
  }
})

analysisRouter.get('/:id', async (req: AuthRequest, res) => {
  try {
    const result = await prisma.analysisResult.findFirst({
      where: { id: req.params.id as string, userId: req.userId },
    })
    if (!result) return res.status(404).json({ error: 'Analysis not found' })
    res.json({ success: true, data: result })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysis' })
  }
})

analysisRouter.post('/readiness/calculate', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const { pitchAnalysisId } = req.body
    let analysis = null

    if (pitchAnalysisId) {
      analysis = await prisma.pitchAnalysis.findUnique({
        where: { id: pitchAnalysisId },
      })
    }

    const result = await calculateReadinessScore(membership.workspaceId, analysis)
    res.json({ success: true, data: result })
  } catch (error) {
    console.error('Readiness score error:', error)
    res.status(500).json({ error: 'Failed to calculate readiness score' })
  }
})

analysisRouter.get('/readiness/history', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const history = await getScoreHistory(membership.workspaceId)
    res.json({ success: true, data: history })
  } catch (error) {
    console.error('Score history error:', error)
    res.status(500).json({ error: 'Failed to fetch score history' })
  }
})

export { analysisRouter }
