import { Router } from 'express'
import { authRouter } from './auth'
import { chatRouter } from './chat'
import { analysisRouter } from './analysis'
import { workspaceRouter } from './workspace'
import { startupRouter } from './startup'
import { pitchDoctorRouter } from './pitch-doctor'
import { reportsRouter } from './reports'
import { demoRouter } from './demo'

const apiRouter = Router()

apiRouter.use('/auth', authRouter)
apiRouter.use('/chat', chatRouter)
apiRouter.use('/analyze', analysisRouter)
apiRouter.use('/workspace', workspaceRouter)
apiRouter.use('/startup', startupRouter)
apiRouter.use('/pitch-doctor', pitchDoctorRouter)
apiRouter.use('/reports', reportsRouter)
apiRouter.use('/demo', demoRouter)

export { apiRouter }
