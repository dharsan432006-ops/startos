import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'

const workspaceRouter = Router()
workspaceRouter.use(authenticate)

workspaceRouter.post('/', async (req: AuthRequest, res) => {
  try {
    const { name, slug } = req.body
    const workspace = await prisma.workspace.create({
      data: {
        name,
        slug,
        members: {
          create: { userId: req.userId!, role: 'OWNER' },
        },
      },
    })
    res.status(201).json({ success: true, data: workspace })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create workspace' })
  }
})

workspaceRouter.get('/current', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
      include: {
        workspace: {
          include: {
            members: {
              include: { user: { select: { id: true, name: true, email: true, image: true } } },
            },
          },
        },
      },
    })
    if (!membership) return res.status(404).json({ error: 'No workspace found' })
    res.json({ success: true, data: membership.workspace })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workspace' })
  }
})

workspaceRouter.get('/:id/stats', async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string
    const [conversations, projects, members] = await Promise.all([
      prisma.conversation.count({ where: { workspaceId: id } }),
      prisma.project.count({ where: { workspaceId: id } }),
      prisma.workspaceMember.count({ where: { workspaceId: id } }),
    ])
    res.json({ success: true, data: { conversations, projects, members } })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

export { workspaceRouter }
