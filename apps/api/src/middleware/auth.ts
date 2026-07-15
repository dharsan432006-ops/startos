import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  userId?: string
  workspaceId?: string
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  try {
    const decoded = jwt.verify(token, process.env.AUTH_SECRET || 'secret') as {
      userId: string
      workspaceId?: string
    }
    req.userId = decoded.userId
    req.workspaceId = decoded.workspaceId
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}
