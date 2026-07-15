import { Router } from 'express'
import { seedDemoData, resetDemoData, getDemoWorkspaceStatus } from '../services/demo-seeder'

const demoRouter = Router()

demoRouter.get('/workspace', async (_req, res) => {
  try {
    const workspaceId = await seedDemoData()
    res.json({
      success: true,
      data: {
        workspaceId,
        name: 'Demo Startup (NovaFlow)',
        description: 'A fictional AI workflow automation startup for demonstration purposes',
        isDemo: true,
      },
    })
  } catch (error) {
    console.error('Demo workspace error:', error)
    res.status(500).json({ error: 'Failed to initialize demo workspace' })
  }
})

demoRouter.post('/reset', async (_req, res) => {
  try {
    const workspaceId = await resetDemoData()
    res.json({ success: true, data: { workspaceId, message: 'Demo data has been reset' } })
  } catch (error) {
    console.error('Demo reset error:', error)
    res.status(500).json({ error: 'Failed to reset demo workspace' })
  }
})

demoRouter.get('/status', async (_req, res) => {
  try {
    const exists = await getDemoWorkspaceStatus()
    res.json({ success: true, data: { initialized: exists } })
  } catch (error) {
    console.error('Demo status error:', error)
    res.status(500).json({ error: 'Failed to check demo status' })
  }
})

export { demoRouter }
