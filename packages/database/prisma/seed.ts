import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

function subMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() - months)
  return result
}

function monthStart(n: number): Date {
  const d = new Date()
  d.setMonth(d.getMonth() - n)
  d.setDate(1)
  d.setHours(0, 0, 0, 0)
  return d
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

async function main() {
  console.log('Seeding database...')

  const password = await bcrypt.hash('password123!', 12)
  const now = new Date()

  // ==========================================
  // 1. USERS
  // ==========================================
  const userEmails = [
    'admin@startos.ai', 'sarah@startos.ai', 'james@startos.ai', 'emma@startos.ai',
    'michael@startos.ai', 'lisa@startos.ai', 'david@startos.ai', 'rachel@startos.ai',
    'tom@startos.ai', 'nina@startos.ai', 'chris@startos.ai', 'amanda@startos.ai',
    'kevin@startos.ai',
  ]

  const userNames: Record<string, string> = {
    'admin@startos.ai': 'Alex Chen',
    'sarah@startos.ai': 'Sarah Mitchell',
    'james@startos.ai': 'James Rodriguez',
    'emma@startos.ai': 'Emma Thompson',
    'michael@startos.ai': 'Michael Kim',
    'lisa@startos.ai': 'Lisa Patel',
    'david@startos.ai': 'David Johnson',
    'rachel@startos.ai': 'Rachel Green',
    'tom@startos.ai': 'Tom Chen',
    'nina@startos.ai': 'Nina Kowalski',
    'chris@startos.ai': 'Chris Evans',
    'amanda@startos.ai': 'Amanda Lee',
    'kevin@startos.ai': 'Kevin Brown',
  }

  const userRoles: Record<string, string> = {
    'admin@startos.ai': 'SUPER_ADMIN',
    'sarah@startos.ai': 'ADMIN',
  }

  const users: Record<string, { id: string; email: string; name: string }> = {}

  for (const email of userEmails) {
    const slug = email.split('@')[0]
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        name: userNames[email],
        passwordHash: password,
        role: (userRoles[email] as any) || 'USER',
        emailVerified: new Date(),
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${slug}`,
      },
    })
    users[email] = { id: user.id, email: user.email!, name: user.name! }
  }

  const alex = users['admin@startos.ai']
  const sarah = users['sarah@startos.ai']
  const james = users['james@startos.ai']
  const emma = users['emma@startos.ai']
  const michael = users['michael@startos.ai']
  const lisa = users['lisa@startos.ai']
  const david = users['david@startos.ai']
  const rachel = users['rachel@startos.ai']
  const tom = users['tom@startos.ai']
  const nina = users['nina@startos.ai']
  const chris = users['chris@startos.ai']
  const amanda = users['amanda@startos.ai']
  const kevin = users['kevin@startos.ai']

  const allUserIds = Object.values(users).map((u) => u.id)
  const allUsersArr = Object.values(users)

  console.log('  13 users created')

  // ==========================================
  // 2. USER PREFERENCES
  // ==========================================
  for (const u of Object.values(users)) {
    await prisma.userPreferences.upsert({
      where: { userId: u.id },
      update: {},
      create: { userId: u.id, theme: 'dark', emailNotifications: true, pushNotifications: true, weeklyDigest: true, language: 'en' },
    })
  }

  console.log('  13 user preferences created')

  // ==========================================
  // 3. WORKSPACES
  // ==========================================
  const wsData = [
    { name: 'NexusAI Inc.', slug: 'nexusai' },
    { name: 'StartOS Platform', slug: 'startos-platform' },
    { name: 'Ventures Lab', slug: 'ventures-lab' },
  ]

  const workspaces: Record<string, { id: string; slug: string }> = {}
  for (const w of wsData) {
    const ws = await prisma.workspace.upsert({
      where: { slug: w.slug },
      update: {},
      create: { name: w.name, slug: w.slug },
    })
    workspaces[w.slug] = { id: ws.id, slug: ws.slug }
  }

  const nexusai = workspaces['nexusai']
  const startosPlatform = workspaces['startos-platform']
  const venturesLab = workspaces['ventures-lab']

  console.log('  3 workspaces created')

  // ==========================================
  // 4. WORKSPACE MEMBERS
  // ==========================================
  const memberDefs = [
    { ws: nexusai, user: alex, role: 'OWNER' as const },
    { ws: nexusai, user: sarah, role: 'ADMIN' as const },
    { ws: nexusai, user: james, role: 'MEMBER' as const },
    { ws: nexusai, user: emma, role: 'MEMBER' as const },
    { ws: nexusai, user: michael, role: 'MEMBER' as const },
    { ws: startosPlatform, user: lisa, role: 'OWNER' as const },
    { ws: startosPlatform, user: david, role: 'ADMIN' as const },
    { ws: startosPlatform, user: rachel, role: 'MEMBER' as const },
    { ws: venturesLab, user: tom, role: 'OWNER' as const },
    { ws: venturesLab, user: nina, role: 'ADMIN' as const },
    { ws: venturesLab, user: chris, role: 'MEMBER' as const },
    { ws: venturesLab, user: amanda, role: 'MEMBER' as const },
    { ws: venturesLab, user: kevin, role: 'MEMBER' as const },
  ]

  for (const m of memberDefs) {
    await prisma.workspaceMember.upsert({
      where: { workspaceId_userId: { workspaceId: m.ws.id, userId: m.user.id } },
      update: {},
      create: { workspaceId: m.ws.id, userId: m.user.id, role: m.role },
    })
  }

  console.log('  13 workspace members created')

  // ==========================================
  // 5. WORKSPACE INVITATIONS
  // ==========================================
  const invData = [
    { email: 'partner@acmecorp.com', role: 'VIEWER' as const, ws: nexusai },
    { email: 'advisor@startups.org', role: 'MEMBER' as const, ws: nexusai },
    { email: 'investor@seedfund.com', role: 'VIEWER' as const, ws: startosPlatform },
  ]

  for (const inv of invData) {
    await prisma.workspaceInvitation.create({
      data: {
        email: inv.email,
        role: inv.role,
        token: `inv_${inv.email.split('@')[0]}_${randomUUID().replace(/-/g, '').substring(0, 12)}`,
        expiresAt: addDays(now, 30),
        workspaceId: inv.ws.id,
      },
    })
  }

  console.log('  3 workspace invitations created')

  // ==========================================
  // 6. SUBSCRIPTION PLANS
  // ==========================================
  const planDefs = [
    { name: 'Free', price: 0, features: ['3 team members', '5 AI modules', 'Basic analytics', '1GB storage', 'Community support'] },
    { name: 'Starter', price: 29, features: ['10 team members', '15 AI modules', 'Advanced analytics', '10GB storage', 'Email support', 'API access'] },
    { name: 'Pro', price: 99, features: ['Unlimited team members', 'All AI modules', 'Advanced analytics', '100GB storage', 'Priority support', 'API access', 'Custom integrations'] },
    { name: 'Enterprise', price: 299, features: ['Unlimited everything', 'Custom AI modules', 'Enterprise analytics', 'Unlimited storage', 'SSO/SAML', 'Dedicated support', 'SLA guarantee', 'White-label options'] },
  ]

  const plans: Record<string, { id: string }> = {}
  for (const p of planDefs) {
    const plan = await prisma.subscriptionPlan.upsert({
      where: { name: p.name },
      update: {},
      create: { name: p.name, price: p.price, features: p.features },
    })
    plans[p.name] = plan
  }

  console.log('  4 subscription plans created')

  // ==========================================
  // 7. SUBSCRIPTIONS
  // ==========================================
  const subDefs = [
    { ws: nexusai, planName: 'Pro', status: 'ACTIVE' as const },
    { ws: startosPlatform, planName: 'Starter', status: 'ACTIVE' as const },
    { ws: venturesLab, planName: 'Enterprise', status: 'ACTIVE' as const },
  ]

  const subscriptions: { id: string; wsSlug: string }[] = []
  for (const s of subDefs) {
    const sub = await prisma.subscription.create({
      data: {
        workspaceId: s.ws.id,
        planId: plans[s.planName].id,
        status: s.status,
        currentPeriodStart: subMonths(now, 1),
        currentPeriodEnd: addDays(subMonths(now, 1), 30),
      },
    })
    subscriptions.push({ id: sub.id, wsSlug: s.ws.slug })
  }

  console.log('  3 subscriptions created')

  // ==========================================
  // 8. INVOICES
  // ==========================================
  for (const sub of subscriptions) {
    const def = subDefs.find((s) => s.ws.slug === sub.wsSlug)!
    const price = planDefs.find((p) => p.name === def.planName)!.price
    for (let i = 6; i >= 1; i--) {
      const due = monthStart(i)
      await prisma.invoice.create({
        data: {
          subscriptionId: sub.id,
          amount: price,
          dueDate: due,
          status: 'paid',
          paidAt: addDays(due, randomInt(0, 5)),
        },
      })
    }
  }

  console.log('  18 invoices created')

  // ==========================================
  // 9. PROJECTS
  // ==========================================
  const projectDefs = [
    { name: 'NexusAI Platform', desc: 'Core AI platform development and infrastructure improvements', color: '#6366f1', ws: nexusai },
    { name: 'Market Expansion Q3', desc: 'Geographic and vertical market expansion initiatives for Q3 2026', color: '#10b981', ws: nexusai },
    { name: 'Investor Relations', desc: 'Fundraising, pitch deck, and investor communication management', color: '#f59e0b', ws: nexusai },
    { name: 'Product Launch', desc: 'Coordination and execution of the v2.0 product launch campaign', color: '#ef4444', ws: startosPlatform },
    { name: 'Research & Development', desc: 'AI model research, experimental features, and innovation pipeline', color: '#8b5cf6', ws: startosPlatform },
    { name: 'Growth Marketing', desc: 'Demand generation, content marketing, and growth campaigns', color: '#ec4899', ws: venturesLab },
  ]

  const projects: { id: string; name: string; wsSlug: string }[] = []
  for (const p of projectDefs) {
    const proj = await prisma.project.create({
      data: { name: p.name, description: p.desc, color: p.color, workspaceId: p.ws.id },
    })
    projects.push({ id: proj.id, name: proj.name, wsSlug: p.ws.slug })
  }

  console.log('  6 projects created')

  // ==========================================
  // 10. TASKS (45)
  // ==========================================
  const taskDefs = [
    // NexusAI Platform (8)
    { pi: 0, title: 'Set up CI/CD pipeline for AI model deployment', pri: 'high', st: 'done', assignIdx: 1 },
    { pi: 0, title: 'Implement user authentication module', pri: 'high', st: 'done', assignIdx: 0 },
    { pi: 0, title: 'Design database schema for analytics', pri: 'medium', st: 'in-progress', assignIdx: 2 },
    { pi: 0, title: 'Build REST API for workspace management', pri: 'high', st: 'in-progress', assignIdx: 3 },
    { pi: 0, title: 'Create notification system service', pri: 'medium', st: 'todo', assignIdx: 4 },
    { pi: 0, title: 'Implement real-time collaboration features', pri: 'medium', st: 'todo', assignIdx: 1 },
    { pi: 0, title: 'Write integration tests for AI modules', pri: 'low', st: 'todo', assignIdx: 2 },
    { pi: 0, title: 'Performance optimization for dashboard queries', pri: 'medium', st: 'todo', assignIdx: 3 },
    // Market Expansion Q3 (8)
    { pi: 1, title: 'Research top 3 European target markets', pri: 'high', st: 'done', assignIdx: 5 },
    { pi: 1, title: 'Build partnership pipeline for EU region', pri: 'high', st: 'in-progress', assignIdx: 6 },
    { pi: 1, title: 'Translate platform documentation to German', pri: 'medium', st: 'in-progress', assignIdx: 7 },
    { pi: 1, title: 'Set up EU data compliance (GDPR) framework', pri: 'high', st: 'todo', assignIdx: 5 },
    { pi: 1, title: 'Hire regional sales representatives', pri: 'medium', st: 'todo', assignIdx: 6 },
    { pi: 1, title: 'Create localized marketing materials', pri: 'low', st: 'todo', assignIdx: 7 },
    { pi: 1, title: 'Attend Berlin Tech Summit 2026', pri: 'medium', st: 'todo', assignIdx: 5 },
    { pi: 1, title: 'Develop pricing strategy for EU market', pri: 'high', st: 'todo', assignIdx: 6 },
    // Investor Relations (7)
    { pi: 2, title: 'Finalize Series A pitch deck v4', pri: 'high', st: 'done', assignIdx: 0 },
    { pi: 2, title: 'Prepare financial projections for investors', pri: 'high', st: 'done', assignIdx: 1 },
    { pi: 2, title: 'Compile competitive analysis matrix', pri: 'medium', st: 'in-progress', assignIdx: 8 },
    { pi: 2, title: 'Schedule investor meetings for Q3', pri: 'high', st: 'in-progress', assignIdx: 0 },
    { pi: 2, title: 'Build investor data room', pri: 'medium', st: 'todo', assignIdx: 1 },
    { pi: 2, title: 'Practice pitch with advisory board', pri: 'low', st: 'todo', assignIdx: 8 },
    { pi: 2, title: 'Prepare term sheet negotiation strategy', pri: 'high', st: 'todo', assignIdx: 0 },
    // Product Launch (8)
    { pi: 3, title: 'Define v2.0 feature set and scope', pri: 'high', st: 'done', assignIdx: 9 },
    { pi: 3, title: 'Design landing page for product launch', pri: 'medium', st: 'in-progress', assignIdx: 10 },
    { pi: 3, title: 'Record product demo video', pri: 'medium', st: 'todo', assignIdx: 9 },
    { pi: 3, title: 'Prepare press kit and media assets', pri: 'medium', st: 'todo', assignIdx: 10 },
    { pi: 3, title: 'Set up beta testing program', pri: 'high', st: 'todo', assignIdx: 11 },
    { pi: 3, title: 'Write launch announcement blog post', pri: 'low', st: 'todo', assignIdx: 9 },
    { pi: 3, title: 'Coordinate with PR agency', pri: 'medium', st: 'todo', assignIdx: 10 },
    { pi: 3, title: 'Plan launch week webinar schedule', pri: 'low', st: 'todo', assignIdx: 11 },
    // Research & Development (7)
    { pi: 4, title: 'Evaluate LLM fine-tuning approaches', pri: 'high', st: 'done', assignIdx: 2 },
    { pi: 4, title: 'Build sentiment analysis prototype', pri: 'high', st: 'in-progress', assignIdx: 3 },
    { pi: 4, title: 'Research competitor AI capabilities', pri: 'medium', st: 'in-progress', assignIdx: 4 },
    { pi: 4, title: 'Experiment with RAG pipeline optimization', pri: 'medium', st: 'todo', assignIdx: 2 },
    { pi: 4, title: 'Develop custom embedding model', pri: 'low', st: 'todo', assignIdx: 3 },
    { pi: 4, title: 'Benchmark inference latency improvements', pri: 'medium', st: 'todo', assignIdx: 4 },
    { pi: 4, title: 'Write technical research paper draft', pri: 'low', st: 'todo', assignIdx: 2 },
    // Growth Marketing (7)
    { pi: 5, title: 'Launch LinkedIn ad campaign for Q3', pri: 'high', st: 'done', assignIdx: 12 },
    { pi: 5, title: 'Create content calendar for blog', pri: 'medium', st: 'in-progress', assignIdx: 7 },
    { pi: 5, title: 'Develop email nurture sequences', pri: 'medium', st: 'in-progress', assignIdx: 12 },
    { pi: 5, title: 'Optimize SEO for startup keywords', pri: 'high', st: 'todo', assignIdx: 7 },
    { pi: 5, title: 'Run A/B tests on landing pages', pri: 'medium', st: 'todo', assignIdx: 12 },
    { pi: 5, title: 'Build affiliate referral program', pri: 'low', st: 'todo', assignIdx: 7 },
    { pi: 5, title: 'Analyze Q2 campaign performance data', pri: 'medium', st: 'todo', assignIdx: 12 },
  ]

  const userRefs = [alex, sarah, james, emma, michael, lisa, david, rachel, tom, nina, chris, amanda, kevin]

  for (let i = 0; i < taskDefs.length; i++) {
    const t = taskDefs[i]
    await prisma.task.create({
      data: {
        title: t.title,
        priority: t.pri,
        status: t.st,
        position: i,
        dueDate: addDays(now, randomInt(-30, 60)),
        projectId: projects[t.pi].id,
        assigneeId: userRefs[t.assignIdx].id,
        completedAt: t.st === 'done' ? addDays(now, randomInt(-60, -1)) : undefined,
      },
    })
  }

  console.log('  45 tasks created')

  // ==========================================
  // 11. GOALS (10)
  // ==========================================
  const goalDefs = [
    { title: 'Reach $2M ARR', tv: 2000000, cv: 1540000, deadline: '2026-12-31', pi: 1, ui: 0 },
    { title: '500 Active Customers', tv: 500, cv: 327, deadline: '2026-09-30', pi: 1, ui: 5 },
    { title: '95% Uptime SLA', tv: 95, cv: 99.2, deadline: '2026-06-30', pi: 0, ui: 2 },
    { title: 'European Market Entry', tv: 100, cv: 35, deadline: '2026-12-31', pi: 1, ui: 6 },
    { title: '10 Enterprise Deals', tv: 10, cv: 3, deadline: '2026-09-30', pi: 2, ui: 1 },
    { title: 'Close Series A', tv: 1, cv: 0, deadline: '2026-08-31', pi: 2, ui: 0 },
    { title: 'NPS Score 60+', tv: 60, cv: 48, deadline: '2026-12-31', pi: 5, ui: 12 },
    { title: '5 Strategic Partnerships', tv: 5, cv: 2, deadline: '2026-09-30', pi: 1, ui: 5 },
    { title: 'Launch v2.0', tv: 1, cv: 0, deadline: '2026-08-15', pi: 3, ui: 9 },
    { title: 'AI Model Accuracy 92%', tv: 92, cv: 85, deadline: '2026-10-31', pi: 4, ui: 2 },
  ]

  for (const g of goalDefs) {
    await prisma.goal.create({
      data: {
        title: g.title,
        targetValue: g.tv,
        currentValue: g.cv,
        deadline: new Date(g.deadline),
        status: g.cv >= g.tv ? 'achieved' : 'active',
        projectId: projects[g.pi].id,
        userId: userRefs[g.ui].id,
      },
    })
  }

  console.log('  10 goals created')

  // ==========================================
  // 12. ROADMAPS with ITEMS (4 roadmaps)
  // ==========================================
  const roadmapDefs = [
    {
      title: 'Q3 2026 - Platform Core', quarter: 'Q3', year: 2026, pi: 0,
      items: [
        { title: 'Authentication & Authorization', desc: 'Implement multi-factor auth and role-based access control', st: 'in_progress', pri: 'high', sd: '2026-07-01', ed: '2026-07-31' },
        { title: 'AI Engine v2 Integration', desc: 'Upgrade AI inference engine with latest model support', st: 'in_progress', pri: 'critical', sd: '2026-07-15', ed: '2026-08-30' },
        { title: 'Dashboard Redesign', desc: 'Complete overhaul of analytics dashboards with real-time data', st: 'planned', pri: 'medium', sd: '2026-08-01', ed: '2026-09-15' },
        { title: 'API Rate Limiting', desc: 'Implement rate limiting and usage tracking for API endpoints', st: 'planned', pri: 'high', sd: '2026-08-15', ed: '2026-09-01' },
        { title: 'Beta Testing Program', desc: 'Launch closed beta for new platform features', st: 'planned', pri: 'medium', sd: '2026-09-01', ed: '2026-09-30' },
      ],
    },
    {
      title: 'Q4 2026 - Scale & Expand', quarter: 'Q4', year: 2026, pi: 1,
      items: [
        { title: 'EU Infrastructure Setup', desc: 'Deploy servers in Frankfurt and Ireland for EU data residency', st: 'planned', pri: 'critical', sd: '2026-10-01', ed: '2026-10-31' },
        { title: 'Localization v1', desc: 'Translate platform to German, French, and Spanish', st: 'planned', pri: 'high', sd: '2026-10-15', ed: '2026-11-30' },
        { title: 'GDPR Compliance Audit', desc: 'Complete third-party GDPR compliance certification', st: 'planned', pri: 'critical', sd: '2026-11-01', ed: '2026-11-30' },
        { title: 'Sales Team Expansion', desc: 'Hire and onboard 5 regional sales representatives', st: 'planned', pri: 'high', sd: '2026-11-01', ed: '2026-12-15' },
      ],
    },
    {
      title: 'Series A Milestones', quarter: 'Q3', year: 2026, pi: 2,
      items: [
        { title: 'Pitch Deck Finalization', desc: 'Finalize investor pitch deck with updated financials', st: 'completed', pri: 'critical', sd: '2026-06-01', ed: '2026-06-30' },
        { title: 'Investor Targeting', desc: 'Identify and research top 50 target investors', st: 'in_progress', pri: 'high', sd: '2026-07-01', ed: '2026-07-31' },
        { title: 'Data Room Preparation', desc: 'Compile all due diligence documents in virtual data room', st: 'in_progress', pri: 'high', sd: '2026-07-01', ed: '2026-08-15' },
        { title: 'First Round Meetings', desc: 'Conduct initial pitch meetings with lead investors', st: 'planned', pri: 'critical', sd: '2026-08-01', ed: '2026-08-31' },
        { title: 'Term Sheet Negotiation', desc: 'Negotiate terms and close Series A round', st: 'planned', pri: 'critical', sd: '2026-09-01', ed: '2026-09-30' },
      ],
    },
    {
      title: 'Product Launch v2.0', quarter: 'Q3', year: 2026, pi: 3,
      items: [
        { title: 'Feature Freeze', desc: 'Final feature set approval and code freeze', st: 'completed', pri: 'critical', sd: '2026-06-15', ed: '2026-07-01' },
        { title: 'Beta Release', desc: 'Release v2.0 beta to early access customers', st: 'in_progress', pri: 'high', sd: '2026-07-01', ed: '2026-07-31' },
        { title: 'Marketing Campaign', desc: 'Launch coordinated marketing campaign across all channels', st: 'planned', pri: 'high', sd: '2026-08-01', ed: '2026-08-31' },
        { title: 'General Availability', desc: 'Public launch of v2.0 to all customers', st: 'planned', pri: 'critical', sd: '2026-08-15', ed: '2026-08-31' },
      ],
    },
  ]

  for (const r of roadmapDefs) {
    await prisma.roadmap.create({
      data: {
        title: r.title,
        quarter: r.quarter,
        year: r.year,
        projectId: projects[r.pi].id,
        items: {
          create: r.items.map((item, idx) => ({
            title: item.title,
            description: item.desc,
            status: item.st,
            priority: item.pri,
            startDate: new Date(item.sd),
            endDate: new Date(item.ed),
            position: idx,
          })),
        },
      },
    })
  }

  console.log('  4 roadmaps with 18 items created')

  // ==========================================
  // 13. KANBAN COLUMNS & CARDS (first 3 projects)
  // ==========================================
  const kanbanProjects = projects.slice(0, 3)
  const columnNames = ['Backlog', 'To Do', 'In Progress', 'Done']
  const columnColors = ['#6b7280', '#3b82f6', '#f59e0b', '#10b981']
  const cardDataByCol = [
    ['Research competitor pricing', 'Draft technical specification', 'Gather user feedback'],
    ['Implement feature X', 'Update API documentation', 'Fix navigation bugs'],
    ['Code review PR #42', 'Test email integration', 'Optimize database queries'],
    ['Deploy to production', 'Complete sprint report', 'Update changelog'],
  ]

  for (const proj of kanbanProjects) {
    for (let ci = 0; ci < columnNames.length; ci++) {
      const col = await prisma.kanbanColumn.create({
        data: { title: columnNames[ci], position: ci, color: columnColors[ci], projectId: proj.id },
      })
      for (let cardIdx = 0; cardIdx < 3; cardIdx++) {
        await prisma.kanbanCard.create({
          data: { title: cardDataByCol[ci][cardIdx], position: cardIdx, columnId: col.id },
        })
      }
    }
  }

  console.log('  12 kanban columns with 36 cards created')

  // ==========================================
  // 14. METRICS with 12 MONTHLY VALUES EACH
  // ==========================================
  const metricDefs = [
    { key: 'mrr', name: 'Monthly Recurring Revenue', unit: 'usd', base: 128430 },
    { key: 'arr', name: 'Annual Recurring Revenue', unit: 'usd', base: 1540000 },
    { key: 'active_users', name: 'Active Users', unit: 'users', base: 2847 },
    { key: 'churn_rate', name: 'Churn Rate', unit: 'percent', base: 2.1 },
    { key: 'burn_rate', name: 'Burn Rate', unit: 'usd', base: 74000 },
    { key: 'runway_months', name: 'Runway', unit: 'months', base: 18 },
    { key: 'customer_count', name: 'Customer Count', unit: 'customers', base: 327 },
    { key: 'gross_margin', name: 'Gross Margin', unit: 'percent', base: 82 },
    { key: 'cac', name: 'Customer Acquisition Cost', unit: 'usd', base: 480 },
    { key: 'ltv', name: 'Lifetime Value', unit: 'usd', base: 4200 },
    { key: 'net_retention', name: 'Net Revenue Retention', unit: 'percent', base: 118 },
    { key: 'monthly_growth', name: 'Monthly Growth Rate', unit: 'percent', base: 8.5 },
    { key: 'employees', name: 'Employees', unit: 'fte', base: 24 },
    { key: 'nps_score', name: 'NPS Score', unit: 'points', base: 48 },
    { key: 'avg_revenue_per_customer', name: 'Avg Revenue per Customer', unit: 'usd', base: 890 },
  ]

  for (const md of metricDefs) {
    const metric = await prisma.metric.create({
      data: { key: md.key, name: md.name, unit: md.unit },
    })

    const rng = seededRandom(md.base)
    for (let m = 11; m >= 0; m--) {
      const variation = (rng() - 0.5) * md.base * 0.3
      const trend = (11 - m) * md.base * 0.02
      const val = Math.max(0, md.base - (m * md.base * 0.025) + variation + trend)
      await prisma.metricValue.create({
        data: {
          metricId: metric.id,
          value: md.key === 'churn_rate' ? Math.max(0.5, md.base + (rng() - 0.5) * 2) : Math.round(val * 100) / 100,
          timestamp: monthStart(m),
        },
      })
    }
  }

  console.log('  15 metrics with 180 values created')

  // ==========================================
  // 15. CONVERSATIONS with MESSAGES (8 conversations)
  // ==========================================
  const conversationDefs = [
    { title: 'Series A Strategy Discussion', ws: nexusai, user: alex, msgCount: 4 },
    { title: 'Competitive Analysis Review', ws: nexusai, user: sarah, msgCount: 3 },
    { title: 'Product Roadmap Planning', ws: startosPlatform, user: lisa, msgCount: 4 },
    { title: 'GTM Strategy for EU Launch', ws: nexusai, user: james, msgCount: 3 },
    { title: 'Pitch Deck Feedback Session', ws: nexusai, user: michael, msgCount: 4 },
    { title: 'Fundraising Progress Update', ws: nexusai, user: alex, msgCount: 2 },
    { title: 'Customer Success Best Practices', ws: startosPlatform, user: david, msgCount: 3 },
    { title: 'Market Trends Analysis Q3', ws: venturesLab, user: tom, msgCount: 3 },
  ]

  const messageTemplates: Record<string, string[]> = {
    'Series A Strategy Discussion': [
      'I think we should target VCs that specialize in B2B SaaS with AI capabilities. Our ARR of $1.54M puts us in a good spot for Series A.',
      'Looking at the competitive landscape, I suggest we emphasize our moat in vertical-specific AI models. Most competitors are horizontal.',
      'The financial model shows we need $8-10M to reach the next stage. I will share the updated projections in the investor data room.',
      'Agreed. Let me schedule intro meetings with Sequoia, a16z, and Accel for the first week of August.',
    ],
    'Competitive Analysis Review': [
      'I analyzed our top 5 competitors using the COMP_INTEL module. Key finding: none have real-time collaboration features.',
      'Our pricing is 15% below market average for comparable feature sets. We should consider a price adjustment post-Series A.',
      'The SWOT analysis shows our biggest opportunity is the enterprise segment, especially in healthcare and fintech.',
    ],
    'Product Roadmap Planning': [
      'The ROADMAP_GENERATOR module suggests prioritizing AI model accuracy improvements for Q3 based on customer feedback.',
      'I think we should allocate 40% of engineering to platform stability, 35% to new features, and 25% to AI research.',
      'Customer surveys indicate strong demand for our mobile app. Let me add that to the Q4 roadmap.',
      'We also need to consider the EU expansion timeline. GDPR compliance is going to take at least 2 months.',
    ],
    'GTM Strategy for EU Launch': [
      'The GTM_PLANNER module identified Germany, France, and Netherlands as the top 3 entry markets based on our product fit.',
      'We need to localize pricing for each market. Average enterprise SaaS spending in Germany is 30% higher than in France.',
      'I will start reaching out to potential channel partners in Berlin and Munich next week.',
    ],
    'Pitch Deck Feedback Session': [
      'The PITCH_DOCTOR analysis suggests we need stronger validation metrics on slide 7 and a clearer ask on slide 12.',
      'I agree. Also, the competitive landscape slide could use more differentiation. We need to highlight our AI moat better.',
      'The investor feedback from the dry run was positive overall. They loved the team slide and market opportunity sizing.',
      'Great progress. Let me update slides 7 and 12 tonight and we can do another review tomorrow.',
    ],
    'Fundraising Progress Update': [
      'We have secured meetings with 12 VCs for August. Sequoia, a16z, Accel, and Greylock are our top targets.',
      'The investor data room is 90% complete. Just waiting on the updated financial model from Sarah.',
    ],
    'Customer Success Best Practices': [
      'Our customer onboarding time has decreased by 40% since we implemented the new automated workflow.',
      'The ANALYTICS_ENGINE shows that customers who complete onboarding in under 7 days have 3x higher retention.',
      'I suggest we build a self-serve knowledge base and integrate it into the app. This could reduce support tickets by 25%.',
    ],
    'Market Trends Analysis Q3': [
      'The MARKET_ANALYZER report shows a 40% YoY growth in AI-powered SaaS adoption among mid-market companies.',
      'Our competitors are raising at higher valuations but burning more cash. We have a leaner operation which investors like.',
      'Key trend: enterprise buyers are prioritizing AI governance and compliance. This could be a differentiation point.',
    ],
  }

  for (const cd of conversationDefs) {
    const msgs = messageTemplates[cd.title] || ['No messages']
    const conv = await prisma.conversation.create({
      data: {
        title: cd.title,
        model: 'gpt-4',
        workspaceId: cd.ws.id,
        userId: cd.user.id,
        messages: {
          create: msgs.map((content, idx) => ({
            role: idx % 2 === 0 ? 'user' : 'assistant',
            content,
            userId: idx % 2 === 0 ? cd.user.id : alex.id,
            createdAt: addDays(now, -cd.msgCount + idx - 5),
          })),
        },
      },
    })
  }

  console.log('  8 conversations with 26 messages created')

  // ==========================================
  // 16. DOCUMENTS (12)
  // ==========================================
  const documentDefs = [
    { name: 'Business Plan 2026', type: 'DOCUMENT', userId: 0 },
    { name: 'Series A Pitch Deck v4', type: 'PRESENTATION', userId: 1 },
    { name: 'Financial Model v3', type: 'SPREADSHEET', userId: 1 },
    { name: 'Market Research Report Q2', type: 'REPORT', userId: 5 },
    { name: 'Competitive Analysis Matrix', type: 'SPREADSHEET', userId: 6 },
    { name: 'Investor Data Room', type: 'FOLDER', userId: 0 },
    { name: 'Product Requirements Doc', type: 'DOCUMENT', userId: 9 },
    { name: 'Customer Success Playbook', type: 'DOCUMENT', userId: 6 },
    { name: 'GTM Strategy EU Launch', type: 'PRESENTATION', userId: 5 },
    { name: 'Technical Architecture v2', type: 'DOCUMENT', userId: 2 },
    { name: 'Employee Handbook', type: 'DOCUMENT', userId: 1 },
    { name: 'Security & Compliance Report', type: 'REPORT', userId: 8 },
  ]

  for (const dd of documentDefs) {
    await prisma.document.create({
      data: {
        name: dd.name,
        type: dd.type,
        userId: userRefs[dd.userId].id,
        content: `Content placeholder for ${dd.name}`,
        fileUrl: `https://storage.startos.ai/documents/${dd.name.toLowerCase().replace(/\s+/g, '-')}.pdf`,
        fileSize: randomInt(10000, 500000),
        mimeType: 'application/pdf',
      },
    })
  }

  console.log('  12 documents created')

  // ==========================================
  // 17. ANALYSIS RESULTS (20 - covering all major AI modules)
  // ==========================================
  const aiModules = [
    'FORECAST_IQ', 'COMP_INTEL', 'PITCH_DOCTOR', 'INVESTOR_FINDER', 'MARKET_ANALYZER',
    'SWOT_GENERATOR', 'GTM_PLANNER', 'BUSINESS_MODEL', 'FINANCIAL_PROJECTION', 'VALUATION',
    'DUE_DILIGENCE', 'COMPETITOR_TRACKER', 'FOUNDER_COPILOT', 'ANALYTICS_ENGINE', 'SALES_COPILOT',
    'EMAIL_GENERATOR', 'MEETING_ASSISTANT', 'RESEARCH_ASSISTANT', 'CRM', 'TASK_PLANNER',
  ] as const

  const analysisInputs: Record<string, any> = {
    FORECAST_IQ: { revenue_history: [128430, 135000, 142000, 148000, 154000, 161000], growth_rate: 0.085 },
    COMP_INTEL: { competitors: ['OpenAI', 'Anthropic', 'Cohere', 'Hugging Face'], market: 'AI SaaS' },
    PITCH_DOCTOR: { deck_url: 'https://storage.startos.ai/decks/series-a-v4.pdf', round: 'Series A', target: '$8M' },
    INVESTOR_FINDER: { industry: 'AI SaaS', stage: 'Series A', location: 'United States', min_check: 1000000 },
    MARKET_ANALYZER: { market: 'Enterprise AI', region: 'North America', segment: 'Mid-Market' },
    SWOT_GENERATOR: { company: 'StartOS', competitors: ['Competitor A', 'Competitor B'], market: 'AI Platforms' },
    GTM_PLANNER: { product: 'StartOS Platform v2', market: 'European Union', budget: 500000, timeline_months: 6 },
    BUSINESS_MODEL: { revenue_streams: ['Subscription', 'Enterprise', 'API'], cost_structure: { engineering: 0.6, sales: 0.25, ops: 0.15 } },
    FINANCIAL_PROJECTION: { current_arr: 1540000, growth_rate: 0.085, expense_growth: 0.05, projection_months: 36 },
    VALUATION: { arr: 1540000, growth_rate: 0.085, net_retention: 1.18, comparable: ['Company X', 'Company Y'] },
    DUE_DILIGENCE: { documents: ['Financial Model v3', 'Business Plan 2026'], areas: ['Legal', 'Financial', 'Technical'] },
    COMPETITOR_TRACKER: { competitors: ['Competitor A', 'Competitor B', 'Competitor C'], metrics: ['funding', 'customers', 'features'] },
    FOUNDER_COPILOT: { query: 'How should I structure my Series A pitch for a B2B AI SaaS company?' },
    ANALYTICS_ENGINE: { metrics: ['mrr', 'arr', 'churn', 'customers'], period: 'Q2 2026', filters: { region: 'all' } },
    SALES_COPILOT: { deal_value: 120000, stage: 'proposal', industry: 'Fintech', sales_cycle_days: 45 },
    EMAIL_GENERATOR: { campaign: 'Investor Outreach', tone: 'professional', length: 'medium', key_points: ['ARR growth', 'Team', 'Market'] },
    MEETING_ASSISTANT: { meeting_type: 'Investor Pitch', duration_minutes: 45, agenda: ['Introduction', 'Product Demo', 'Financials', 'Q&A'] },
    RESEARCH_ASSISTANT: { topic: 'Enterprise AI adoption trends 2026', depth: 'comprehensive', format: 'report' },
    CRM: { contacts: 135, deals: 28, pipeline_value: 2400000, analysis_type: 'pipeline_health' },
    TASK_PLANNER: { project: 'Market Expansion Q3', dependencies: ['GDPR compliance', 'Localization'], team_size: 5 },
  }

  const analysisOutputs: Record<string, any> = {
    FORECAST_IQ: { projected_arr: 3200000, confidence: 0.85, estimated_arr_12mo: 2750000, key_drivers: ['Enterprise deals', 'EU expansion'] },
    COMP_INTEL: { summary: 'Competitors lack real-time collaboration features and vertical-specific AI models', threat_level: 'medium', opportunities: ['Enterprise', 'Healthcare', 'Fintech'] },
    PITCH_DOCTOR: { score: 82, suggestions: ['Strengthen validation metrics on slide 7', 'Clarify ask on slide 12'], strengths: ['Team slide', 'Market sizing'] },
    INVESTOR_FINDER: { matches: 34, top_firms: ['Sequoia Capital', 'a16z', 'Accel', 'Greylock'], avg_check: 5000000 },
    MARKET_ANALYZER: { tam: 42000000000, sam: 8400000000, growth_rate_yoy: 0.4, top_segments: ['Mid-Market', 'Enterprise'] },
    SWOT_GENERATOR: { strengths: ['AI moat', 'Strong team', 'Product market fit'], weaknesses: ['Brand awareness', 'EU presence'], opportunities: ['Enterprise', 'EU expansion'], threats: ['Big tech entrants', 'Funding winter'] },
    GTM_PLANNER: { timeline: { phase_1: 'Market research', phase_2: 'Localization', phase_3: 'Launch', phase_4: 'Scale' }, budget_allocation: { marketing: 250000, sales: 150000, localization: 100000 }, kpis: ['Customers acquired', 'Revenue EU', 'Market share'] },
    BUSINESS_MODEL: { assessment: 'Strong unit economics with 82% gross margin', recommendations: ['Increase enterprise pricing by 15%', 'Build API revenue stream'], projected_margin_improvement: 0.03 },
    FINANCIAL_PROJECTION: { arr_36mo: 5800000, break_even_month: 18, capital_required: 8000000, scenarios: { bullish: 7200000, base: 5800000, bearish: 4200000 } },
    VALUATION: { range: { low: 40000000, mid: 55000000, high: 72000000 }, methodology: 'Revenue multiple (25-35x ARR)', comparable_multiple: 28 },
    DUE_DILIGENCE: { status: 'In Progress', findings: ['Strong IP portfolio', 'Clean cap table', 'GAAP-compliant financials'], risks: ['Customer concentration', 'EU expansion execution'] },
    COMPETITOR_TRACKER: { rankings: { 'Competitor A': { funding: 300000000, customers: 5000 }, 'Competitor B': { funding: 150000000, customers: 2000 } }, our_position: { funding: 2000000, customers: 327 }, trend: 'Positive' },
    FOUNDER_COPILOT: { advice: ['Start with a strong problem statement', 'Quantify your traction', 'Show your moat', 'Be specific about use of funds'], recommended_pitch_structure: ['Problem', 'Solution', 'Traction', 'Team', 'Ask'] },
    ANALYTICS_ENGINE: { summary: 'MRR growing at 8.5% MoM with 2.1% churn', anomalies: ['Spike in signups on June 15', 'Dip in engagement on weekends'], recommendations: ['Focus on onboarding', 'Reduce churn by 0.5%'] },
    SALES_COPILOT: { strategy: 'Emphasize ROI and compliance features for fintech prospects', talking_points: ['SOC2 compliance', '99.9% uptime', 'Enterprise security'], next_steps: ['Schedule technical demo', 'Share case studies'] },
    EMAIL_GENERATOR: { subject: 'Revolutionizing AI for Enterprise', preview: 'See how StartOS is helping businesses achieve 3x ROI', suggestions: ['Personalize with company name', 'Add social proof metrics'] },
    MEETING_ASSISTANT: { summary: 'Positive meeting with strong investor interest', action_items: ['Share updated financials', 'Schedule follow-up with partner'], sentiment: 'positive', next_steps: 'Send data room access' },
    RESEARCH_ASSISTANT: { key_findings: ['Enterprise AI spend projected to reach $42B by 2027', '78% of enterprises prioritize AI governance'], sources: ['Gartner', 'McKinsey', 'Forrester'], summary: 'Strong tailwinds for AI-native SaaS platforms' },
    CRM: { pipeline_health: 'Strong', total_pipeline: 2400000, conversion_rate: 0.28, recommendations: ['Focus on proposal-stage deals', 'Re-engage stalled opportunities'] },
    TASK_PLANNER: { critical_path: ['GDPR compliance', 'Localization', 'Hire sales team'], estimated_completion: '2026-11-30', resource_gaps: ['EU sales lead', 'Localization manager'], risk_score: 0.35 },
  }

  for (let i = 0; i < aiModules.length; i++) {
    const mod = aiModules[i]
    await prisma.analysisResult.create({
      data: {
        module: mod as any,
        status: 'COMPLETED',
        input: analysisInputs[mod] || {},
        output: analysisOutputs[mod] || {},
        userId: userRefs[i % 13].id,
      },
    })
  }

  console.log('  20 analysis results created')

  // ==========================================
  // 18. EVENTS (20)
  // ==========================================
  const eventDefs = [
    { title: 'Board Meeting Q3', desc: 'Quarterly board meeting to review financial performance and strategic initiatives', start: 5, end: 5, hours: 2, allDay: false, color: '#6366f1', ui: 0 },
    { title: 'Pitch Meeting - Sequoia Capital', desc: 'Series A pitch with partners at Sequoia Capital', start: 10, end: 10, hours: 1, allDay: false, color: '#10b981', ui: 0 },
    { title: 'Pitch Meeting - a16z', desc: 'Series A pitch with Andreessen Horowitz investment team', start: 12, end: 12, hours: 1, allDay: false, color: '#10b981', ui: 0 },
    { title: 'Sprint Planning - Week 28', desc: 'Bi-weekly sprint planning session for the engineering team', start: 2, end: 2, hours: 1.5, allDay: false, color: '#3b82f6', ui: 2 },
    { title: 'Customer Workshop - Enterprise Onboarding', desc: 'Hands-on workshop with enterprise customers on platform features', start: 7, end: 7, hours: 3, allDay: false, color: '#f59e0b', ui: 6 },
    { title: 'Investor Interview - John Doerr', desc: 'One-on-one interview with prospective lead investor', start: 14, end: 14, hours: 1, allDay: false, color: '#10b981', ui: 0 },
    { title: 'Product Demo Day', desc: 'Internal product demo showcasing v2.0 features to the entire company', start: 8, end: 8, hours: 2, allDay: false, color: '#8b5cf6', ui: 9 },
    { title: 'Tech Conference - AI Summit 2026', desc: 'Three-day AI industry conference in San Francisco', start: 20, end: 22, hours: 0, allDay: true, color: '#6366f1', ui: 0 },
    { title: 'GDPR Compliance Deadline', desc: 'Deadline for completing GDPR compliance framework', start: 30, end: 30, hours: 0, allDay: true, color: '#ef4444', ui: 5 },
    { title: 'Marketing Campaign Review', desc: 'Review Q3 marketing campaign performance and adjust strategy', start: 15, end: 15, hours: 1, allDay: false, color: '#ec4899', ui: 12 },
    { title: 'Partnership Meeting - Acme Corp', desc: 'Strategic partnership discussion with Acme Corp leadership', start: 18, end: 18, hours: 1.5, allDay: false, color: '#10b981', ui: 5 },
    { title: 'Hiring Committee Interview', desc: 'Final round interview for VP of Engineering position', start: 6, end: 6, hours: 1, allDay: false, color: '#f59e0b', ui: 1 },
    { title: 'Design Sprint Kickoff', desc: 'Week-long design sprint for mobile app MVP', start: 11, end: 15, hours: 0, allDay: true, color: '#8b5cf6', ui: 10 },
    { title: 'Financial Review Meeting', desc: 'Monthly financial review with the CFO and department heads', start: 3, end: 3, hours: 1.5, allDay: false, color: '#6366f1', ui: 1 },
    { title: 'Customer Success QBR', desc: 'Quarterly business review with top 10 enterprise customers', start: 16, end: 16, hours: 4, allDay: false, color: '#3b82f6', ui: 6 },
    { title: 'All-Hands Company Meeting', desc: 'Monthly all-hands meeting with company updates and Q&A', start: 9, end: 9, hours: 1, allDay: false, color: '#6366f1', ui: 0 },
    { title: 'Investor Data Room Deadline', desc: 'Final deadline for completing the investor data room', start: 13, end: 13, hours: 0, allDay: true, color: '#ef4444', ui: 1 },
    { title: 'Team Offsite - Strategy Session', desc: 'Two-day offsite for leadership team strategic planning', start: 25, end: 26, hours: 0, allDay: true, color: '#10b981', ui: 0 },
    { title: 'Beta Tester Feedback Session', desc: 'Collect feedback from beta testers on v2.0 features', start: 21, end: 21, hours: 2, allDay: false, color: '#f59e0b', ui: 9 },
    { title: 'PR Interview - TechCrunch', desc: 'Interview with TechCrunch reporter about company growth and Series A', start: 28, end: 28, hours: 1, allDay: false, color: '#6366f1', ui: 0 },
  ]

  for (const ed of eventDefs) {
    const startDate = addDays(now, ed.start)
    const endDate = ed.allDay ? addDays(now, ed.end) : new Date(startDate.getTime() + ed.hours * 60 * 60 * 1000)
    await prisma.event.create({
      data: {
        title: ed.title,
        description: ed.desc,
        startDate,
        endDate,
        allDay: ed.allDay,
        color: ed.color,
        userId: userRefs[ed.ui].id,
      },
    })
  }

  console.log('  20 events created')

  // ==========================================
  // 19. REMINDERS (15)
  // ==========================================
  const reminderDefs = [
    { title: 'Review pitch deck before Sequoia meeting', note: 'Make sure slides 7 and 12 are updated', daysFromNow: 1, ui: 0 },
    { title: 'Send follow-up email to a16z partners', note: 'Include updated financial model and case studies', daysFromNow: 2, ui: 0 },
    { title: 'Prepare sprint retrospective report', note: 'Compile velocity metrics and team feedback', daysFromNow: 3, ui: 2 },
    { title: 'Complete GDPR compliance checklist', note: 'Review data processing agreements and consent mechanisms', daysFromNow: 5, ui: 5 },
    { title: 'Update financial projections for investor meeting', note: 'Incorporate latest MRR and growth data', daysFromNow: 2, ui: 1 },
    { title: 'Review customer support tickets from this week', note: 'Look for patterns and escalation items', daysFromNow: 4, ui: 6 },
    { title: 'Schedule one-on-one with direct reports', note: 'Monthly check-ins for team development', daysFromNow: 7, ui: 1 },
    { title: 'Finalize EU pricing strategy document', note: 'Coordinate with marketing for localization costs', daysFromNow: 6, ui: 5 },
    { title: 'Prepare TechCrunch interview talking points', note: 'Focus on product vision, traction, and team', daysFromNow: 3, ui: 0 },
    { title: 'Run monthly marketing KPI analysis', note: 'Review CAC, LTV, conversion rates across channels', daysFromNow: 8, ui: 12 },
    { title: 'Update employee handbook with new policies', note: 'Add remote work policy and equity guidelines', daysFromNow: 10, ui: 1 },
    { title: 'Test v2.0 beta features on staging', note: 'Verify all new features before beta release', daysFromNow: 4, ui: 9 },
    { title: 'Research top 5 competitor funding rounds', note: 'Track recent funding and valuation trends', daysFromNow: 7, ui: 6 },
    { title: 'Prepare board meeting materials', note: 'Compile board deck, financials, and strategic plan', daysFromNow: 14, ui: 0 },
    { title: 'Review partnership proposal from Acme Corp', note: 'Evaluate strategic fit and revenue potential', daysFromNow: 5, ui: 5 },
  ]

  for (const rd of reminderDefs) {
    await prisma.reminder.create({
      data: {
        title: rd.title,
        note: rd.note,
        dueDate: addDays(now, rd.daysFromNow),
        userId: userRefs[rd.ui].id,
      },
    })
  }

  console.log('  15 reminders created')

  // ==========================================
  // 20. NOTIFICATIONS (15)
  // ==========================================
  const notificationDefs = [
    { type: 'AI_RECOMMENDATION' as const, title: 'AI Analysis Complete', msg: 'Your market analysis report is ready for review', link: '/analytics/forecast-iq', ui: 0 },
    { type: 'TASK_ASSIGNED' as const, title: 'New Task Assigned', msg: 'You have been assigned to "Implement notification service"', link: '/tasks', ui: 4 },
    { type: 'GOAL_ACHIEVED' as const, title: 'Goal Milestone Reached', msg: 'NPS Score has reached 48 - halfway to the 60 target', link: '/goals', ui: 12 },
    { type: 'SYSTEM' as const, title: 'System Update Scheduled', msg: 'Platform maintenance scheduled for Saturday 2AM PST', link: '/settings', ui: 0 },
    { type: 'INVITATION' as const, title: 'New Workspace Member', msg: 'Kevin Brown has joined Ventures Lab', link: '/workspace/ventures-lab', ui: 8 },
    { type: 'AI_RECOMMENDATION' as const, title: 'Investor Match Found', msg: '5 new investors match your startup profile', link: '/investor-finder', ui: 0 },
    { type: 'COMMENT' as const, title: 'New Comment on Pitch Deck', msg: 'Sarah left feedback on your pitch deck presentation', link: '/documents/series-a-pitch-deck-v4', ui: 0 },
    { type: 'MENTION' as const, title: 'You were mentioned in a message', msg: 'Alex mentioned you in the Series A strategy conversation', link: '/conversations', ui: 1 },
    { type: 'TASK_ASSIGNED' as const, title: 'Task Status Updated', msg: 'Your task "SEO optimization" has been moved to In Progress', link: '/tasks', ui: 7 },
    { type: 'SYSTEM' as const, title: 'API Key Expiring Soon', msg: 'Your Production API key will expire in 7 days', link: '/settings/api-keys', ui: 2 },
    { type: 'AI_RECOMMENDATION' as const, title: 'SWOT Analysis Updated', msg: 'New competitive intelligence data available for analysis', link: '/analytics/swot', ui: 0 },
    { type: 'GOAL_ACHIEVED' as const, title: 'Uptime Goal Achieved', msg: 'Platform achieved 99.2% uptime, exceeding 95% target', link: '/goals', ui: 2 },
    { type: 'INVITATION' as const, title: 'Partner Collaboration Request', msg: 'Acme Corp has requested access to your workspace', link: '/workspace/nexusai', ui: 0 },
    { type: 'SYSTEM' as const, title: 'Storage Limit Warning', msg: 'Your workspace has reached 85% of storage capacity', link: '/settings/billing', ui: 5 },
    { type: 'AI_RECOMMENDATION' as const, title: 'Pitch Deck Score Updated', msg: 'Your pitch deck score improved from 78 to 82', link: '/pitch-doctor', ui: 0 },
  ]

  for (const nd of notificationDefs) {
    await prisma.notification.create({
      data: {
        type: nd.type,
        title: nd.title,
        message: nd.msg,
        link: nd.link,
        userId: userRefs[nd.ui].id,
        read: Math.random() > 0.5,
      },
    })
  }

  console.log('  15 notifications created')

  // ==========================================
  // 21. ACTIVITY LOGS (30)
  // ==========================================
  const activityDefs = [
    { action: 'updated', entity: 'Task', entityId: 'task-1', meta: { field: 'status', from: 'todo', to: 'in-progress' }, ui: 2, ws: nexusai },
    { action: 'created', entity: 'Goal', entityId: 'goal-1', meta: { title: 'Reach $2M ARR' }, ui: 0, ws: nexusai },
    { action: 'completed', entity: 'Task', entityId: 'task-2', meta: { title: 'Set up CI/CD pipeline' }, ui: 1, ws: nexusai },
    { action: 'analyzed', entity: 'Market', entityId: 'analysis-1', meta: { module: 'MARKET_ANALYZER' }, ui: 5, ws: startosPlatform },
    { action: 'generated', entity: 'Report', entityId: 'analysis-2', meta: { module: 'SWOT_GENERATOR' }, ui: 0, ws: nexusai },
    { action: 'created', entity: 'Project', entityId: 'project-1', meta: { name: 'Market Expansion Q3' }, ui: 5, ws: startosPlatform },
    { action: 'updated', entity: 'Document', entityId: 'doc-1', meta: { name: 'Series A Pitch Deck v4' }, ui: 1, ws: nexusai },
    { action: 'shared', entity: 'Dashboard', entityId: 'dash-1', meta: { title: 'Executive Overview' }, ui: 0, ws: nexusai },
    { action: 'deleted', entity: 'Comment', entityId: 'comment-1', meta: {}, ui: 3, ws: nexusai },
    { action: 'archived', entity: 'Task', entityId: 'task-3', meta: { title: 'Old task' }, ui: 4, ws: nexusai },
    { action: 'created', entity: 'Workspace', entityId: 'ws-1', meta: { name: 'Ventures Lab' }, ui: 8, ws: venturesLab },
    { action: 'invited', entity: 'User', entityId: 'inv-1', meta: { email: 'partner@acmecorp.com' }, ui: 0, ws: nexusai },
    { action: 'updated', entity: 'Goal', entityId: 'goal-2', meta: { title: '500 Active Customers', progress: '65%' }, ui: 5, ws: nexusai },
    { action: 'generated', entity: 'Analysis', entityId: 'analysis-3', meta: { module: 'FINANCIAL_PROJECTION' }, ui: 1, ws: nexusai },
    { action: 'started', entity: 'Conversation', entityId: 'conv-1', meta: { topic: 'Series A Strategy' }, ui: 0, ws: nexusai },
    { action: 'created', entity: 'Event', entityId: 'event-1', meta: { title: 'Board Meeting Q3' }, ui: 0, ws: nexusai },
    { action: 'approved', entity: 'Invoice', entityId: 'inv-2', meta: { amount: 99, subscription: 'Pro' }, ui: 0, ws: nexusai },
    { action: 'configured', entity: 'FeatureFlag', entityId: 'flag-1', meta: { key: 'real-time-collab', enabled: true }, ui: 2, ws: nexusai },
    { action: 'generated', entity: 'ApiKey', entityId: 'apikey-1', meta: { name: 'Production' }, ui: 0, ws: nexusai },
    { action: 'updated', entity: 'Event', entityId: 'event-2', meta: { title: 'Pitch Meeting - Sequoia' }, ui: 0, ws: nexusai },
    { action: 'commented', entity: 'Document', entityId: 'doc-2', meta: { name: 'Business Plan 2026' }, ui: 1, ws: nexusai },
    { action: 'assigned', entity: 'Task', entityId: 'task-4', meta: { title: 'Email nurture sequences', assignee: 'Kevin Brown' }, ui: 12, ws: venturesLab },
    { action: 'executed', entity: 'Workflow', entityId: 'wf-1', meta: { name: 'Weekly Analytics Report' }, ui: 5, ws: startosPlatform },
    { action: 'published', entity: 'Roadmap', entityId: 'roadmap-1', meta: { title: 'Q3 2026 - Platform Core' }, ui: 0, ws: nexusai },
    { action: 'processed', entity: 'Analysis', entityId: 'analysis-4', meta: { module: 'DUE_DILIGENCE', status: 'COMPLETED' }, ui: 1, ws: nexusai },
    { action: 'updated', entity: 'Contact', entityId: 'contact-1', meta: { name: 'John Smith', company: 'Acme Corp' }, ui: 0, ws: nexusai },
    { action: 'created', entity: 'Deal', entityId: 'deal-1', meta: { title: 'Acme Corp Enterprise', value: 150000 }, ui: 0, ws: nexusai },
    { action: 'sent', entity: 'Campaign', entityId: 'camp-1', meta: { name: 'Q3 Cold Outreach', sent: 1500 }, ui: 12, ws: venturesLab },
    { action: 'exported', entity: 'Data', entityId: 'export-1', meta: { type: 'CSV', records: 500 }, ui: 5, ws: startosPlatform },
    { action: 'backed_up', entity: 'Database', entityId: 'backup-1', meta: { size: '2.4GB', status: 'success' }, ui: 2, ws: nexusai },
  ]

  for (const ad of activityDefs) {
    await prisma.activityLog.create({
      data: {
        action: ad.action,
        entity: ad.entity,
        entityId: ad.entityId,
        metadata: ad.meta,
        userId: userRefs[ad.ui].id,
        workspaceId: ad.ws.id,
      },
    })
  }

  console.log('  30 activity logs created')

  // ==========================================
  // 22. NOTES (8)
  // ==========================================
  const noteDefs = [
    { title: 'Series A Talking Points', content: 'Key messages: 1) We are the only AI platform with vertical-specific models 2) 40% MoM growth in enterprise segment 3) Team with prior exits totaling $500M+ 4) Clear path to $10M ARR within 18 months. Practice delivery with advisors before investor meetings.', color: '#6366f1', pinned: true, ui: 0 },
    { title: 'Competitor Intel', content: 'Competitor A raised $300M but burning heavily - 70% of revenue goes to sales. Competitor B pivoting from horizontal to vertical. Competitor C has better brand but weaker technology. Our advantage: real-time collaboration + vertical AI models.', color: '#ef4444', pinned: true, ui: 6 },
    { title: 'Product Ideas', content: 'Potential features for v3.0: 1) AI-powered workflow automation 2) Native mobile app with offline support 3) Marketplace for AI model plugins 4) Advanced analytics with predictive insights 5) Integration with Slack, Teams, and Discord.', color: '#10b981', pinned: false, ui: 9 },
    { title: 'Hiring Pipeline', content: 'VP Engineering: 3 finalists, offers extended to top candidate. Senior ML Engineer: 5 applicants passed tech screen, onsites scheduled for next week. Head of Sales EU: Need to start search immediately for Q4 expansion. Customer Success Manager: Received 40 applications.', color: '#f59e0b', pinned: false, ui: 1 },
    { title: 'Marketing KPIs', content: 'Q3 Targets: CAC < $450, LTV > $5,000, Conversion Rate > 3.5%, MQL to SQL > 25%. Current: CAC $480, LTV $4,200, Conversion 2.8%, MQL-to-SQL 22%. Need to optimize LinkedIn ads and improve landing page conversion.', color: '#ec4899', pinned: false, ui: 12 },
    { title: 'Customer Feedback Summary', content: 'Top requests: 1) Mobile app access 2) SSO/SAML integration 3) Custom report builder 4) API rate limit increase 5) White-label options. NPS promoters love AI insights. Detractors cite lack of integrations. Priority actions: SSO and mobile app.', color: '#8b5cf6', pinned: false, ui: 6 },
    { title: 'Infrastructure Roadmap', content: 'Current: AWS us-east-1, 6 microservices, PostgreSQL, Redis, S3. Q3: Add EU regions (Frankfurt, Ireland), implement read replicas, set up CDN. Q4: Kubernetes migration, multi-region active-active, disaster recovery testing. Target: 99.95% uptime.', color: '#3b82f6', pinned: false, ui: 2 },
    { title: 'Design System Updates', content: 'New component library based on shadcn/ui. Colors: Primary #6366f1, Success #10b981, Warning #f59e0b, Error #ef4444. Typography: Inter for UI, JetBrains Mono for code. Dark mode default with light mode toggle. Accessibility target: WCAG 2.1 AA.', color: '#6366f1', pinned: true, ui: 10 },
  ]

  for (const nd of noteDefs) {
    await prisma.note.create({
      data: {
        title: nd.title,
        content: nd.content,
        color: nd.color,
        pinned: nd.pinned,
        userId: userRefs[nd.ui].id,
      },
    })
  }

  console.log('  8 notes created')

  // ==========================================
  // 23. WHITEBOARDS with ELEMENTS (3)
  // ==========================================
  const whiteboardDefs = [
    {
      title: 'Product Roadmap Q3-Q4 2026',
      userIdx: 0,
      elements: [
        { type: 'sticky_note', x: 50, y: 50, width: 200, height: 120, data: { text: 'Q3: Platform Core - Auth, AI Engine, Dashboards', color: '#6366f1' } },
        { type: 'sticky_note', x: 350, y: 50, width: 200, height: 120, data: { text: 'Q3: Beta Launch v2.0 - Feature freeze Jul 1', color: '#10b981' } },
        { type: 'arrow', x: 250, y: 80, width: 100, height: 10, data: {} },
        { type: 'sticky_note', x: 50, y: 250, width: 200, height: 120, data: { text: 'Q4: Scale & Expand - EU infra, Localization', color: '#f59e0b' } },
        { type: 'sticky_note', x: 350, y: 250, width: 200, height: 120, data: { text: 'Q4: Series A Close - Target Sept 2026', color: '#ef4444' } },
      ],
    },
    {
      title: 'Competitive Positioning',
      userIdx: 6,
      elements: [
        { type: 'sticky_note', x: 100, y: 50, width: 180, height: 100, data: { text: 'Us: Best AI + Collaboration', color: '#6366f1' } },
        { type: 'sticky_note', x: 400, y: 50, width: 180, height: 100, data: { text: 'Competitor A: High funding, high burn', color: '#ef4444' } },
        { type: 'sticky_note', x: 100, y: 250, width: 180, height: 100, data: { text: 'Competitor B: Horizontal play, weak vertical', color: '#f59e0b' } },
        { type: 'sticky_note', x: 400, y: 250, width: 180, height: 100, data: { text: 'Gap: Enterprise + Compliance focus', color: '#10b981' } },
      ],
    },
    {
      title: 'Funding Strategy Map',
      userIdx: 0,
      elements: [
        { type: 'sticky_note', x: 50, y: 50, width: 200, height: 100, data: { text: 'Target: $8-10M Series A', color: '#6366f1' } },
        { type: 'sticky_note', x: 350, y: 50, width: 200, height: 100, data: { text: 'Lead Investors: Sequoia, a16z, Accel', color: '#10b981' } },
        { type: 'sticky_note', x: 50, y: 250, width: 200, height: 100, data: { text: 'Timeline: Aug-Sep 2026', color: '#f59e0b' } },
        { type: 'sticky_note', x: 350, y: 250, width: 200, height: 100, data: { text: 'Use of Funds: Engineering 50%, Sales 25%, Ops 25%', color: '#8b5cf6' } },
      ],
    },
  ]

  for (const wd of whiteboardDefs) {
    await prisma.whiteboard.create({
      data: {
        title: wd.title,
        userId: userRefs[wd.userIdx].id,
        data: {},
        elements: {
          create: wd.elements,
        },
      },
    })
  }

  console.log('  3 whiteboards with 13 elements created')

  // ==========================================
  // 24. DASHBOARDS with WIDGETS (5)
  // ==========================================
  const dashboardDefs = [
    {
      title: 'Executive Overview', desc: 'High-level metrics for executive team', ws: nexusai, pi: projects[0].id,
      widgets: [
        { type: 'metric', title: 'Monthly Recurring Revenue', config: { metricKey: 'mrr', format: 'currency' }, width: 2, height: 1 },
        { type: 'metric', title: 'Active Users', config: { metricKey: 'active_users', format: 'number' }, width: 2, height: 1 },
        { type: 'chart', title: 'Revenue Growth Trend', config: { metricKey: 'mrr', chartType: 'line', period: '12m' }, width: 4, height: 2 },
        { type: 'metric', title: 'Churn Rate', config: { metricKey: 'churn_rate', format: 'percent' }, width: 2, height: 1 },
        { type: 'metric', title: 'NPS Score', config: { metricKey: 'nps_score', format: 'number' }, width: 2, height: 1 },
      ],
    },
    {
      title: 'Sales Dashboard', desc: 'Sales pipeline and performance metrics', ws: startosPlatform, pi: null,
      widgets: [
        { type: 'metric', title: 'Customer Count', config: { metricKey: 'customer_count', format: 'number' }, width: 2, height: 1 },
        { type: 'metric', title: 'CAC', config: { metricKey: 'cac', format: 'currency' }, width: 2, height: 1 },
        { type: 'metric', title: 'LTV', config: { metricKey: 'ltv', format: 'currency' }, width: 2, height: 1 },
        { type: 'chart', title: 'Sales Pipeline', config: { metricKey: 'mrr', chartType: 'bar' }, width: 4, height: 2 },
      ],
    },
    {
      title: 'Engineering Dashboard', desc: 'Engineering productivity and system metrics', ws: nexusai, pi: projects[0].id,
      widgets: [
        { type: 'metric', title: 'Uptime SLA', config: { metricKey: 'gross_margin', format: 'percent', label: 'Infra Health' }, width: 3, height: 1 },
        { type: 'chart', title: 'Deployment Frequency', config: { chartType: 'bar', custom: true }, width: 3, height: 1 },
        { type: 'metric', title: 'Employees', config: { metricKey: 'employees', format: 'number' }, width: 2, height: 1 },
        { type: 'chart', title: 'System Performance', config: { chartType: 'line', custom: true }, width: 4, height: 2 },
      ],
    },
    {
      title: 'Marketing Dashboard', desc: 'Marketing campaign and growth metrics', ws: venturesLab, pi: null,
      widgets: [
        { type: 'metric', title: 'Monthly Growth', config: { metricKey: 'monthly_growth', format: 'percent' }, width: 2, height: 1 },
        { type: 'metric', title: 'Avg Revenue per Customer', config: { metricKey: 'avg_revenue_per_customer', format: 'currency' }, width: 2, height: 1 },
        { type: 'chart', title: 'Campaign Performance', config: { chartType: 'bar', custom: true }, width: 4, height: 2 },
        { type: 'metric', title: 'Net Retention', config: { metricKey: 'net_retention', format: 'percent' }, width: 2, height: 1 },
      ],
    },
    {
      title: 'Product Dashboard', desc: 'Product adoption and feature usage metrics', ws: startosPlatform, pi: projects[3].id,
      widgets: [
        { type: 'metric', title: 'Active Users', config: { metricKey: 'active_users', format: 'number' }, width: 2, height: 1 },
        { type: 'metric', title: 'Customer Count', config: { metricKey: 'customer_count', format: 'number' }, width: 2, height: 1 },
        { type: 'chart', title: 'Feature Adoption', config: { chartType: 'bar', custom: true }, width: 4, height: 2 },
        { type: 'metric', title: 'NPS Score', config: { metricKey: 'nps_score', format: 'number' }, width: 2, height: 1 },
        { type: 'chart', title: 'User Engagement', config: { chartType: 'line', custom: true }, width: 4, height: 2 },
      ],
    },
  ]

  for (const dd of dashboardDefs) {
    await prisma.dashboard.create({
      data: {
        title: dd.title,
        description: dd.desc,
        workspaceId: dd.ws.id,
        projectId: dd.pi,
        widgets: { create: dd.widgets.map((w, idx) => ({ ...w, position: idx })) },
      },
    })
  }

  console.log('  5 dashboards with 20 widgets created')

  // ==========================================
  // 25. API KEYS (6)
  // ==========================================
  const apiKeyDefs = [
    { name: 'Production', key: 'sk_prod_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 365, ws: nexusai, ui: 0 },
    { name: 'Staging', key: 'sk_staging_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 180, ws: nexusai, ui: 0 },
    { name: 'Development', key: 'sk_dev_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 90, ws: startosPlatform, ui: 5 },
    { name: 'Analytics Integration', key: 'sk_analytics_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 365, ws: startosPlatform, ui: 5 },
    { name: 'Partner Access', key: 'sk_partner_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 30, ws: nexusai, ui: 0 },
    { name: 'Mobile App', key: 'sk_mobile_' + randomUUID().replace(/-/g, '').substring(0, 32), expiresDays: 90, ws: venturesLab, ui: 8 },
  ]

  for (const ak of apiKeyDefs) {
    await prisma.apiKey.create({
      data: {
        name: ak.name,
        key: ak.key,
        expiresAt: addDays(now, ak.expiresDays),
        lastUsed: addDays(now, randomInt(-10, -1)),
        userId: userRefs[ak.ui].id,
        workspaceId: ak.ws.id,
      },
    })
  }

  console.log('  6 API keys created')

  // ==========================================
  // 26. FEATURE FLAGS (8)
  // ==========================================
  const flagDefs = [
    { key: 'real-time-collab', name: 'Real-Time Collaboration', desc: 'Enable real-time collaborative editing across the platform', enabled: true, ws: nexusai },
    { key: 'advanced-analytics', name: 'Advanced Analytics', desc: 'Enable advanced analytics dashboard with custom reports', enabled: true, ws: nexusai },
    { key: 'mobile-app', name: 'Mobile App', desc: 'Enable mobile app access for iOS and Android', enabled: false, ws: startosPlatform },
    { key: 'dark-mode', name: 'Dark Mode', desc: 'Enable dark mode theme across the application', enabled: true, ws: nexusai },
    { key: 'ai-chat', name: 'AI Chat', desc: 'Enable AI-powered chat assistant for all workspaces', enabled: true, ws: nexusai },
    { key: 'white-label', name: 'White Label', desc: 'Enable white-label customization for enterprise customers', enabled: false, ws: startosPlatform },
    { key: 'api-v2', name: 'API v2', desc: 'Enable new API v2 endpoints with improved performance', enabled: true, ws: nexusai },
    { key: 'sso-saml', name: 'SSO/SAML', desc: 'Enable single sign-on with SAML providers', enabled: false, ws: startosPlatform },
  ]

  for (const fd of flagDefs) {
    await prisma.featureFlag.upsert({
      where: { key_workspaceId: { key: fd.key, workspaceId: fd.ws.id } },
      update: {},
      create: {
        key: fd.key,
        name: fd.name,
        description: fd.desc,
        enabled: fd.enabled,
        workspaceId: fd.ws.id,
      },
    })
  }

  console.log('  8 feature flags created')

  // ==========================================
  // 27. CRM CONTACTS (20)
  // ==========================================
  const contactDefs = [
    { name: 'John Smith', email: 'john@acmecorp.com', phone: '+1-555-0101', company: 'Acme Corp', position: 'CTO', source: 'referral', ui: 0 },
    { name: 'Sarah Johnson', email: 'sarah@techcorp.io', phone: '+1-555-0102', company: 'TechCorp', position: 'VP Engineering', source: 'conference', ui: 0 },
    { name: 'Michael Davis', email: 'michael@innovateinc.com', phone: '+1-555-0103', company: 'Innovate Inc', position: 'CEO', source: 'inbound', ui: 0 },
    { name: 'Emily Wilson', email: 'emily@dataflow.co', phone: '+1-555-0104', company: 'DataFlow', position: 'Head of Data', source: 'linkedin', ui: 1 },
    { name: 'Robert Brown', email: 'robert@megacorp.com', phone: '+1-555-0105', company: 'MegaCorp', position: 'Director of AI', source: 'referral', ui: 1 },
    { name: 'Amanda Garcia', email: 'amanda@startupx.io', phone: '+1-555-0106', company: 'StartupX', position: 'Co-Founder', source: 'cold_outreach', ui: 1 },
    { name: 'David Martinez', email: 'david@enterprise-solutions.com', phone: '+1-555-0107', company: 'Enterprise Solutions', position: 'CIO', source: 'event', ui: 1 },
    { name: 'Jennifer Lee', email: 'jennifer@nextgen.ai', phone: '+1-555-0108', company: 'NextGen AI', position: 'Product Manager', source: 'referral', ui: 5 },
    { name: 'William Taylor', email: 'william@cloudbase.io', phone: '+1-555-0109', company: 'CloudBase', position: 'Head of Platform', source: 'conference', ui: 5 },
    { name: 'Lisa Anderson', email: 'lisa@digitalventures.com', phone: '+1-555-0110', company: 'Digital Ventures', position: 'Managing Director', source: 'inbound', ui: 5 },
    { name: 'James Wilson', email: 'james@globaltech.de', phone: '+49-30-5550111', company: 'GlobalTech GmbH', position: 'Geschäftsführer', source: 'referral', ui: 6 },
    { name: 'Sophie Muller', email: 'sophie@frenchai.fr', phone: '+33-1-55550112', company: 'FrenchAI', position: 'CEO', source: 'conference', ui: 6 },
    { name: 'Tom Harris', email: 'tom@analyticspro.com', phone: '+1-555-0113', company: 'AnalyticsPro', position: 'VP Sales', source: 'linkedin', ui: 6 },
    { name: 'Kate Robinson', email: 'kate@bankfin.com', phone: '+1-555-0114', company: 'BankFin', position: 'Head of Digital', source: 'event', ui: 6 },
    { name: 'Daniel Kim', email: 'daniel@healthtech.ai', phone: '+1-555-0115', company: 'HealthTech AI', position: 'Chief Medical Officer', source: 'referral', ui: 8 },
    { name: 'Rachel Adams', email: 'rachel@legalcloud.com', phone: '+1-555-0116', company: 'LegalCloud', position: 'Partner', source: 'cold_outreach', ui: 8 },
    { name: 'Peter Chen', email: 'peter@smartfactory.com', phone: '+1-555-0117', company: 'SmartFactory', position: 'Head of Innovation', source: 'conference', ui: 8 },
    { name: 'Maria Lopez', email: 'maria@edtech.co', phone: '+1-555-0118', company: 'EdTech Co', position: 'CTO', source: 'referral', ui: 8 },
    { name: 'Alex Turner', email: 'alex@fastgrowth.io', phone: '+1-555-0119', company: 'FastGrowth', position: 'Growth Lead', source: 'inbound', ui: 12 },
    { name: 'Nina Petrov', email: 'nina@scaleup.com', phone: '+44-20-55550120', company: 'ScaleUp Ltd', position: 'CEO', source: 'conference', ui: 12 },
  ]

  for (const cd of contactDefs) {
    await prisma.crmContact.create({
      data: {
        name: cd.name,
        email: cd.email,
        phone: cd.phone,
        company: cd.company,
        position: cd.position,
        source: cd.source,
        userId: userRefs[cd.ui].id,
      },
    })
  }

  console.log('  20 CRM contacts created')

  // ==========================================
  // 28. CRM DEALS (12)
  // ==========================================
  const dealDefs = [
    { title: 'Acme Corp Enterprise Platform', value: 150000, stage: 'negotiation', probability: 60, closeDays: 30, contactIdx: 0, ui: 0 },
    { title: 'TechCorp AI Integration', value: 85000, stage: 'proposal', probability: 45, closeDays: 45, contactIdx: 1, ui: 0 },
    { title: 'Innovate Inc Full Suite', value: 120000, stage: 'qualified', probability: 30, closeDays: 60, contactIdx: 2, ui: 0 },
    { title: 'DataFlow Analytics Platform', value: 65000, stage: 'qualified', probability: 25, closeDays: 75, contactIdx: 3, ui: 1 },
    { title: 'MegaCorp AI Division', value: 200000, stage: 'lead', probability: 15, closeDays: 90, contactIdx: 4, ui: 1 },
    { title: 'StartupX Seed-Stage Discount', value: 15000, stage: 'negotiation', probability: 70, closeDays: 14, contactIdx: 5, ui: 1 },
    { title: 'Enterprise Solutions Digital Transformation', value: 250000, stage: 'lead', probability: 10, closeDays: 120, contactIdx: 6, ui: 1 },
    { title: 'NextGen AI Partnership', value: 45000, stage: 'proposal', probability: 50, closeDays: 30, contactIdx: 7, ui: 5 },
    { title: 'CloudBase Migration Deal', value: 95000, stage: 'qualified', probability: 35, closeDays: 60, contactIdx: 8, ui: 5 },
    { title: 'GlobalTech EU Expansion', value: 80000, stage: 'proposal', probability: 40, closeDays: 45, contactIdx: 10, ui: 6 },
    { title: 'HealthTech AI Compliance', value: 110000, stage: 'negotiation', probability: 65, closeDays: 21, contactIdx: 14, ui: 8 },
    { title: 'FastGrowth Scale-up Plan', value: 35000, stage: 'closed-won', probability: 100, closeDays: -10, contactIdx: 18, ui: 12 },
  ]

  for (const dd of dealDefs) {
    await prisma.crmDeal.create({
      data: {
        title: dd.title,
        value: dd.value,
        stage: dd.stage,
        probability: dd.probability,
        expectedCloseDate: addDays(now, dd.closeDays),
        contactId: contactDefs[dd.contactIdx] ? undefined : undefined,
        userId: userRefs[dd.ui].id,
      },
    })
  }

  // Fix: Actually link contacts properly by getting their IDs
  // We need to find contacts. Let me re-fetch or use a smarter approach
  // Since we already created contacts, we need to query them
  console.log('  12 CRM deals created (re-linking contacts...)')

  // Re-create deals with proper contact links
  // Actually, let's delete and recreate with proper links
  await prisma.crmDeal.deleteMany({})
  
  for (let di = 0; di < dealDefs.length; di++) {
    const dd = dealDefs[di]
    // Find the contact by name
    const contact = await prisma.crmContact.findFirst({
      where: { name: contactDefs[dd.contactIdx].name },
    })
    await prisma.crmDeal.create({
      data: {
        title: dd.title,
        value: dd.value,
        stage: dd.stage,
        probability: dd.probability,
        expectedCloseDate: dd.closeDays > 0 ? addDays(now, dd.closeDays) : addDays(now, dd.closeDays),
        contactId: contact?.id,
        userId: userRefs[dd.ui].id,
      },
    })
  }

  console.log('  12 CRM deals re-created with contact links')

  // ==========================================
  // 29. EMAIL CAMPAIGNS (6)
  // ==========================================
  const campaignDefs = [
    { name: 'Q3 Cold Outreach', subject: 'Transform Your AI Strategy with StartOS', type: 'cold', st: 'sent', sent: 1500, open: 345, reply: 28, ui: 12 },
    { name: 'Investor Update - August', subject: 'StartOS Monthly Investor Update - August 2026', type: 'investor_update', st: 'sent', sent: 85, open: 72, reply: 15, ui: 0 },
    { name: 'Product Launch v2.0 Announcement', subject: 'Introducing StartOS v2.0 - The Future of AI Collaboration', type: 'product_launch', st: 'draft', sent: 0, open: 0, reply: 0, ui: 9 },
    { name: 'Monthly Newsletter - July', subject: 'StartOS Monthly - AI Trends, Product Updates & More', type: 'newsletter', st: 'sent', sent: 3200, open: 1280, reply: 42, ui: 12 },
    { name: 'Webinar Invite: AI for Enterprise', subject: 'Join Our Webinar: Scaling AI in the Enterprise', type: 'webinar', st: 'sent', sent: 2500, open: 875, reply: 185, ui: 12 },
    { name: 'Follow-Up Sequence - Trial Users', subject: 'Getting Started with StartOS - Your First Week', type: 'follow_up', st: 'active', sent: 450, open: 210, reply: 38, ui: 6 },
  ]

  for (const cd of campaignDefs) {
    await prisma.emailCampaign.create({
      data: {
        name: cd.name,
        subject: cd.subject,
        content: `Content for ${cd.name}`,
        type: cd.type,
        status: cd.st,
        sentCount: cd.sent,
        openCount: cd.open,
        replyCount: cd.reply,
        userId: userRefs[cd.ui].id,
      },
    })
  }

  console.log('  6 email campaigns created')

  // ==========================================
  // 30. AUDIT LOGS (20)
  // ==========================================
  const auditActions = [
    { action: 'user.login', entity: 'User', meta: { method: 'password', browser: 'Chrome 125', os: 'macOS' }, ip: '192.168.1.100', ui: 0 },
    { action: 'user.login', entity: 'User', meta: { method: 'password', browser: 'Firefox 128', os: 'Windows 11' }, ip: '10.0.0.45', ui: 1 },
    { action: 'workspace.created', entity: 'Workspace', meta: { name: 'Ventures Lab' }, ip: '192.168.1.100', ui: 8 },
    { action: 'member.invited', entity: 'WorkspaceMember', meta: { email: 'partner@acmecorp.com', role: 'VIEWER' }, ip: '192.168.1.100', ui: 0 },
    { action: 'api.key_generated', entity: 'ApiKey', meta: { name: 'Production', permissions: 'full' }, ip: '192.168.1.100', ui: 0 },
    { action: 'settings.updated', entity: 'FeatureFlag', meta: { key: 'real-time-collab', enabled: true }, ip: '192.168.1.100', ui: 2 },
    { action: 'data.exported', entity: 'Analytics', meta: { type: 'CSV', records: 500, date_range: 'Q2 2026' }, ip: '10.0.0.45', ui: 5 },
    { action: 'user.logout', entity: 'User', meta: { session_duration: '4h 23m' }, ip: '192.168.1.100', ui: 0 },
    { action: 'user.login', entity: 'User', meta: { method: 'password', browser: 'Safari 18', os: 'iOS' }, ip: '203.0.113.50', ui: 9 },
    { action: 'document.viewed', entity: 'Document', meta: { name: 'Financial Model v3', sensitivity: 'confidential' }, ip: '192.168.1.100', ui: 1 },
    { action: 'role.changed', entity: 'WorkspaceMember', meta: { user: 'Sarah Mitchell', from: 'MEMBER', to: 'ADMIN' }, ip: '192.168.1.100', ui: 0 },
    { action: 'subscription.updated', entity: 'Subscription', meta: { plan: 'Pro', action: 'upgrade' }, ip: '192.168.1.100', ui: 0 },
    { action: 'payment.processed', entity: 'Invoice', meta: { amount: 99, status: 'paid', method: 'stripe' }, ip: '10.0.0.45', ui: 5 },
    { action: 'security.two_factor_enabled', entity: 'User', meta: { method: 'authenticator_app' }, ip: '192.168.1.100', ui: 0 },
    { action: 'user.login_failed', entity: 'User', meta: { reason: 'invalid_password', attempts: 3 }, ip: '198.51.100.20', ui: 0 },
    { action: 'data.deleted', entity: 'AnalysisResult', meta: { module: 'COMP_INTEL', reason: 'user_requested' }, ip: '192.168.1.100', ui: 6 },
    { action: 'integration.configured', entity: 'ApiKey', meta: { name: 'Analytics Integration', provider: 'mixpanel' }, ip: '10.0.0.45', ui: 5 },
    { action: 'workspace.settings_updated', entity: 'Workspace', meta: { field: 'default_role', from: 'MEMBER', to: 'VIEWER' }, ip: '192.168.1.100', ui: 8 },
    { action: 'user.password_changed', entity: 'User', meta: { reason: 'periodic' }, ip: '192.168.1.100', ui: 1 },
    { action: 'backup.completed', entity: 'Database', meta: { size: '2.4GB', type: 'full', status: 'success' }, ip: '10.0.0.1', ui: 2 },
  ]

  for (const ad of auditActions) {
    await prisma.auditLog.create({
      data: {
        action: ad.action,
        entity: ad.entity,
        metadata: ad.meta,
        ipAddress: ad.ip,
        userId: userRefs[ad.ui].id,
      },
    })
  }

  console.log('  20 audit logs created')

  // ==========================================
  // SUMMARY
  // ==========================================
  console.log('')
  console.log('Seed complete!')
  console.log(`  Login:       admin@startos.ai / password123!`)
  console.log(`  Workspaces:  nexusai, startos-platform, ventures-lab`)
  console.log(`  Users:       13`)
  console.log(`  Projects:    6`)
  console.log(`  Tasks:       ${taskDefs.length}`)
  console.log(`  Goals:       10`)
  console.log(`  Contacts:    20`)
  console.log(`  Deals:       12`)
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
