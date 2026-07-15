import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'
import { generateReport, getReport, listReports } from '../services/pdf-report'

const reportsRouter = Router()
reportsRouter.use(authenticate)

reportsRouter.post('/', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const { title, pitchAnalysisId } = req.body
    if (!title) {
      return res.status(400).json({ error: 'Report title is required' })
    }

    const report = await generateReport({
      workspaceId: membership.workspaceId,
      userId: req.userId!,
      title,
      pitchAnalysisId,
    })

    res.status(201).json({ success: true, data: report })
  } catch (error) {
    console.error('Generate report error:', error)
    res.status(500).json({ error: 'Failed to generate report' })
  }
})

reportsRouter.get('/', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20

    const result = await listReports(membership.workspaceId, page, limit)
    res.json({ success: true, ...result })
  } catch (error) {
    console.error('List reports error:', error)
    res.status(500).json({ error: 'Failed to list reports' })
  }
})

reportsRouter.get('/:id', async (req: AuthRequest, res) => {
  try {
    const report = await getReport(req.params.id as string)

    if (!report) {
      return res.status(404).json({ error: 'Report not found' })
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: report.workspaceId,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ success: true, data: report })
  } catch (error) {
    console.error('Get report error:', error)
    res.status(500).json({ error: 'Failed to fetch report' })
  }
})

reportsRouter.get('/:id/download', async (req: AuthRequest, res) => {
  try {
    const report = await getReport(req.params.id as string)

    if (!report) {
      return res.status(404).json({ error: 'Report not found' })
    }

    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: report.workspaceId,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const html = (report.content as { html?: string })?.html
    if (!html) {
      return res.status(404).json({ error: 'Report content not found' })
    }

    res.setHeader('Content-Type', 'text/html')
    res.setHeader('Content-Disposition', `attachment; filename="${report.title.replace(/[^a-zA-Z0-9]/g, '_')}.html"`)
    res.send(html)
  } catch (error) {
    console.error('Download report error:', error)
    res.status(500).json({ error: 'Failed to download report' })
  }
})

export { reportsRouter }
