import { Router } from 'express'
import { prisma } from '@startos/database'
import { authenticate, type AuthRequest } from '../middleware/auth'

const chatRouter = Router()
chatRouter.use(authenticate)

chatRouter.get('/conversations', async (req: AuthRequest, res) => {
  try {
    const conversations = await prisma.conversation.findMany({
      where: { userId: req.userId },
      orderBy: { updatedAt: 'desc' },
      take: 50,
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
          take: 1,
        },
      },
    })
    res.json({ success: true, data: conversations })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch conversations' })
  }
})

chatRouter.post('/conversations', async (req: AuthRequest, res) => {
  try {
    const conversation = await prisma.conversation.create({
      data: {
        title: req.body.title || 'New conversation',
        userId: req.userId!,
        workspaceId: req.body.workspaceId || 'default',
      },
    })
    res.status(201).json({ success: true, data: conversation })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create conversation' })
  }
})

chatRouter.get('/conversations/:id/messages', async (req: AuthRequest, res) => {
  try {
    const messages = await prisma.message.findMany({
      where: { conversationId: req.params.id as string },
      orderBy: { createdAt: 'asc' },
    })
    res.json({ success: true, data: messages })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' })
  }
})

chatRouter.post('/conversations/:id/messages', async (req: AuthRequest, res) => {
  try {
    const message = await prisma.message.create({
      data: {
        role: 'user',
        content: req.body.content,
        conversationId: req.params.id as string,
        userId: req.userId!,
      },
    })
    res.status(201).json({ success: true, data: message })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create message' })
  }
})

export { chatRouter }
