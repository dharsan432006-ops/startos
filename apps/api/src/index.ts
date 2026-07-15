import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { rateLimit } from 'express-rate-limit'
import Redis from 'ioredis'
import { prisma } from '@startos/database'
import { apiRouter } from './routes'
import { errorHandler } from './middleware/error-handler'

const app = express()
const httpServer = createServer(app)

let redis: Redis | null = null
try {
  redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')
  redis.on('error', () => {})
} catch {} 

const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
})

app.use(helmet())
app.use(cors({ origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000' }))
app.use(compression())
app.use(morgan('dev'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

const limiter = rateLimit({
  windowMs: 60_000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
})
app.use(limiter)

app.use('/api', apiRouter)

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  })
})

app.use(errorHandler)

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  socket.on('join-workspace', (workspaceId: string) => {
    socket.join(`workspace:${workspaceId}`)
  })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

const PORT = process.env.PORT || 4000

httpServer.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`)
})

process.on('SIGTERM', async () => {
  await prisma.$disconnect()
  redis?.disconnect()
  httpServer.close()
  process.exit(0)
})
