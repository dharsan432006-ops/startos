import type { Response, NextFunction } from 'express'
import { prisma } from '@startos/database'
import type { AuthRequest } from './auth'

export async function workspaceGuard(req: AuthRequest, res: Response, next: NextFunction) {
  const workspaceId = req.params.workspaceId || req.body.workspaceId || req.query.workspaceId

  if (!workspaceId) {
    return res.status(400).json({ error: 'Workspace ID is required' })
  }

  try {
    const membership = await prisma.workspaceMember.findUnique({
      where: {
        workspaceId_userId: {
          workspaceId: workspaceId as string,
          userId: req.userId!,
        },
      },
    })

    if (!membership) {
      return res.status(403).json({ error: 'Access to this workspace denied' })
    }

    req.workspaceId = workspaceId as string
    next()
  } catch {
    return res.status(500).json({ error: 'Failed to verify workspace access' })
  }
}
