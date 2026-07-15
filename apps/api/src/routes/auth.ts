import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '@startos/database'
import { loginSchema, registerSchema } from '@startos/shared'
import { validate } from '../middleware/validate'

const authRouter = Router()

authRouter.post('/register', validate(registerSchema), async (req, res) => {
  try {
    const { email, password, name } = req.body

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({
      data: { email, passwordHash, name },
    })

    const token = jwt.sign(
      { userId: user.id },
      process.env.AUTH_SECRET || 'secret',
      { expiresIn: '7d' },
    )

    res.status(201).json({
      success: true,
      data: { token, user: { id: user.id, email: user.email, name: user.name } },
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

authRouter.post('/login', validate(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user?.passwordHash) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.AUTH_SECRET || 'secret',
      { expiresIn: '7d' },
    )

    res.json({
      success: true,
      data: { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } },
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

authRouter.get('/me', async (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ error: 'Unauthorized' })

  try {
    const decoded = jwt.verify(token, process.env.AUTH_SECRET || 'secret') as { userId: string }
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: { memberships: { include: { workspace: true } } },
    })
    if (!user) return res.status(404).json({ error: 'User not found' })

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        role: user.role,
        workspaces: user.memberships.map((m) => ({
          id: m.workspace.id,
          name: m.workspace.name,
          slug: m.workspace.slug,
          role: m.role,
        })),
      },
    })
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export { authRouter }
