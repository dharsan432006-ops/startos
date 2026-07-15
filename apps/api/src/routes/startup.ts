import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'
import { workspaceGuard } from '../middleware/workspace-guard'
import {
  createOrUpdateProfile,
  getStartupContext,
  getCompletionPercentage,
} from '../services/startup-context'

const startupRouter = Router()
startupRouter.use(authenticate)

startupRouter.post('/', workspaceGuard, async (req: AuthRequest, res) => {
  try {
    const profile = await createOrUpdateProfile(req.workspaceId!, req.body)
    res.status(201).json({ success: true, data: profile })
  } catch (error) {
    console.error('Create/update startup profile error:', error)
    res.status(500).json({ error: 'Failed to save startup profile' })
  }
})

startupRouter.get('/', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const { profile, exists } = await getStartupContext(membership.workspaceId)

    if (!exists) {
      return res.json({ success: true, data: null })
    }

    res.json({ success: true, data: profile })
  } catch (error) {
    console.error('Get startup profile error:', error)
    res.status(500).json({ error: 'Failed to fetch startup profile' })
  }
})

startupRouter.put('/', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const profile = await createOrUpdateProfile(membership.workspaceId, req.body)
    res.json({ success: true, data: profile })
  } catch (error) {
    console.error('Update startup profile error:', error)
    res.status(500).json({ error: 'Failed to update startup profile' })
  }
})

startupRouter.get('/completion', async (req: AuthRequest, res) => {
  try {
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId: req.userId },
    })
    if (!membership) {
      return res.status(404).json({ error: 'No workspace found' })
    }

    const percentage = await getCompletionPercentage(membership.workspaceId)
    res.json({ success: true, data: { completionPercentage: percentage } })
  } catch (error) {
    console.error('Get completion error:', error)
    res.status(500).json({ error: 'Failed to fetch completion percentage' })
  }
})

export { startupRouter }
