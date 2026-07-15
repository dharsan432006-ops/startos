'use client'

import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Users, DollarSign, Activity, Calendar, CheckSquare, Target, Building, ExternalLink, ArrowUpRight, ArrowDownRight, Lightbulb, Bell } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, KpiCard, Badge, Avatar, ProgressBar, EmptyState } from '@startos/ui'
import { dashboardStats, recentActivity, revenueChartData, userGrowthData, investors, tasks, calendarEvents, notifications, competitors, teamMembers, marketData, burnRateData } from '@/lib/mock-data'

const trendData = [65, 72, 68, 85, 78, 90, 88, 95, 92, 98, 105, 112]
const userTrend = [2800, 2950, 2750, 3100, 3200, 3400, 3600, 3800, 3950, 4200, 4450, 4800]
const burnTrend = [82, 79, 76, 74, 72, 68, 65, 63, 60, 58, 55, 52]
const churnTrend = [3.2, 3.0, 2.8, 2.5, 2.4, 2.3, 2.2, 2.1, 2.0, 1.9, 1.8, 1.7]

const maxRevenue = Math.max(...revenueChartData.map((d) => d.value))

const topTasks = tasks.filter((t) => t.status !== 'done').slice(0, 5)

const todayEvents = calendarEvents.filter((e) => {
  const today = new Date()
  const eventDate = new Date(e.date)
  return eventDate >= today && eventDate <= new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
}).slice(0, 4)

const topInvestors = investors.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3)

const unreadNotifs = notifications.filter((n) => !n.read).slice(0, 3)

const Container = motion.div

function StatsRow() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
      <KpiCard
        title="Monthly Revenue"
        value="$128,430"
        change="+12.5%"
        changeLabel="vs last month"
        trend="up"
        icon={DollarSign}
        iconColor="text-emerald-500"
        iconBg="bg-emerald-500/10"
        sparklineData={trendData}
        index={0}
      />
      <KpiCard
        title="Active Users"
        value="2,847"
        change="+8.2%"
        changeLabel="vs last month"
        trend="up"
        icon={Users}
        iconColor="text-blue-500"
        iconBg="bg-blue-500/10"
        sparklineData={userTrend}
        index={1}
      />
      <KpiCard
        title="Burn Rate"
        value="$68K"
        change="-5.6%"
        changeLabel="vs last month"
        trend="down"
        icon={Activity}
        iconColor="text-amber-500"
        iconBg="bg-amber-500/10"
        sparklineData={burnTrend}
        index={2}
      />
      <KpiCard
        title="Monthly Growth"
        value="23.5%"
        change="+4.3 pp"
        changeLabel="vs last quarter"
        trend="up"
        icon={TrendingUp}
        iconColor="text-violet-500"
        iconBg="bg-violet-500/10"
        sparklineData={churnTrend}
        index={3}
      />
    </div>
  )
}

function RevenueWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>Monthly recurring revenue performance</CardDescription>
        </div>
        <Badge variant="success" size="sm" dot>+23.5% YoY</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex h-52 items-end gap-1.5 pt-2">
          {revenueChartData.map((d, i) => (
            <motion.div
              key={d.month}
              className="flex flex-1 flex-col items-center gap-1.5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.008 }}
            >
              <motion.div
                className="w-full rounded-lg bg-gradient-to-t from-primary/80 to-primary/30 transition-all duration-300"
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / maxRevenue) * 100}%` }}
                transition={{ delay: i * 0.008, duration: 0.2, ease: 'easeOut' }}
                style={{ minHeight: '8px' }}
              />
              <span className="text-[9px] font-medium text-muted-foreground/50">{d.month}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
          <span className="text-xs text-muted-foreground/60">${revenueChartData[0]!.value.toLocaleString()}</span>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}
            className="flex items-center gap-1"
          >
            <span className="text-2xl font-bold text-foreground">${revenueChartData[revenueChartData.length - 1]!.value.toLocaleString()}</span>
            <span className="flex items-center text-xs font-medium text-success">
              <ArrowUpRight className="h-3 w-3" />
              12.5%
            </span>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  )
}

function AIInsightsWidget() {
  return (
    <Card className="h-full" gradient>
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>AI Insights</CardTitle>
          <CardDescription>Smart recommendations for your startup</CardDescription>
        </div>
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {[
          {
            icon: Lightbulb,
            title: 'Revenue opportunity identified',
            desc: 'Increasing Enterprise tier pricing by 15% could add $18K MRR based on current demand.',
            color: 'text-amber-500',
            bg: 'bg-amber-500/10',
          },
          {
            icon: TrendingUp,
            title: 'Burn rate optimization',
            desc: 'Your burn rate dropped 5.6% this month. At this trajectory, runway extends to 36 months.',
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10',
          },
          {
            icon: Target,
            title: 'Investor readiness score: 82',
            desc: 'Pitch deck needs improvement in competition & business model sections to reach Series A ready.',
            color: 'text-violet-500',
            bg: 'bg-violet-500/10',
          },
        ].map((insight, i) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.03 }}
            className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-accent/50 cursor-pointer"
          >
            <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', insight.bg)}>
              <insight.icon className={cn('h-4 w-4', insight.color)} strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{insight.title}</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5 leading-relaxed">{insight.desc}</p>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  )
}

function TasksWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Priority Tasks</CardTitle>
          <CardDescription>{topTasks.length} tasks remaining this week</CardDescription>
        </div>
        <Badge variant="warning" size="sm">{topTasks.filter(t => t.priority === 'High').length} high</Badge>
      </CardHeader>
      <CardContent className="space-y-1">
        {topTasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.015 }}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/50 cursor-pointer"
          >
            <div className={cn(
              'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
              task.priority === 'High' ? 'border-destructive/30 bg-destructive/5' :
              task.priority === 'Medium' ? 'border-warning/30 bg-warning/5' :
              'border-border/50 bg-muted/30',
            )}>
              <CheckSquare className={cn(
                'h-3 w-3',
                task.priority === 'High' ? 'text-destructive' :
                task.priority === 'Medium' ? 'text-warning' :
                'text-muted-foreground/50',
              )} strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{task.title}</p>
              <p className="text-[10px] text-muted-foreground/50">{task.assignee}</p>
            </div>
            <span className="text-[10px] text-muted-foreground/40 shrink-0">{task.due}</span>
          </motion.div>
        ))}
        <button className="w-full mt-2 rounded-xl py-2 text-xs font-medium text-primary hover:bg-primary/5 transition-colors">
          View all tasks →
        </button>
      </CardContent>
    </Card>
  )
}

function CalendarWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Upcoming</CardTitle>
          <CardDescription>Next 7 days</CardDescription>
        </div>
        <Calendar className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
      </CardHeader>
      <CardContent className="space-y-1">
        {todayEvents.length > 0 ? (
          todayEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/50 cursor-pointer"
            >
              <div className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                event.type === 'meeting' ? 'bg-violet-500/10 text-violet-500' :
                event.type === 'call' ? 'bg-blue-500/10 text-blue-500' :
                event.type === 'deadline' ? 'bg-red-500/10 text-red-500' :
                event.type === 'presentation' ? 'bg-amber-500/10 text-amber-500' :
                'bg-emerald-500/10 text-emerald-500',
              )}>
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground truncate">{event.title}</p>
                <p className="text-[10px] text-muted-foreground/50">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {event.time}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <EmptyState title="No upcoming events" description="Your calendar is clear for the week" />
        )}
      </CardContent>
    </Card>
  )
}

function InvestorMatchesWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Investor Matches</CardTitle>
          <CardDescription>AI-matched firms for your startup</CardDescription>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
      </CardHeader>
      <CardContent className="space-y-2">
        {topInvestors.map((inv, i) => (
          <motion.div
            key={inv.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.025 }}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/30 cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-[10px] font-semibold text-primary">
              {inv.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{inv.name}</p>
              <p className="text-[11px] text-muted-foreground/60">{inv.focus} · {inv.stage}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-semibold text-success">{inv.matchScore}%</p>
              <p className="text-[9px] text-muted-foreground/40">match</p>
            </div>
          </motion.div>
        ))}
        <button className="w-full mt-1 rounded-xl py-2 text-xs font-medium text-primary hover:bg-primary/5 transition-colors">
          Find more investors →
        </button>
      </CardContent>
    </Card>
  )
}

function CompetitorSummaryWidget() {
  const topCompetitor = competitors.slice(0, 3)
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Competitive Landscape</CardTitle>
          <CardDescription>Key competitors in your space</CardDescription>
        </div>
        <Building className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
      </CardHeader>
      <CardContent className="space-y-2">
        {topCompetitor.map((comp, i) => (
          <motion.div
            key={comp.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.025 }}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/30 cursor-pointer"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/50 text-[10px] font-semibold text-muted-foreground">
              {comp.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{comp.name}</p>
              <p className="text-[11px] text-muted-foreground/60 truncate">{comp.funding} · {comp.marketShare}% share</p>
            </div>
            <Badge variant={comp.marketShare > 10 ? 'warning' : 'outline'} size="sm">
              {comp.marketShare}%
            </Badge>
          </motion.div>
        ))}
        <button className="w-full mt-1 rounded-xl py-2 text-xs font-medium text-primary hover:bg-primary/5 transition-colors">
          Full competitive analysis →
        </button>
      </CardContent>
    </Card>
  )
}

function NotificationsWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>Stay informed</CardDescription>
        </div>
        <Bell className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
      </CardHeader>
      <CardContent className="space-y-1">
        {unreadNotifs.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.02 }}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/30 cursor-pointer"
          >
            <div className={cn(
              'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
              n.type === 'success' ? 'bg-success/10 text-success' :
              n.type === 'warning' ? 'bg-warning/10 text-warning' :
              n.type === 'error' ? 'bg-destructive/10 text-destructive' :
              'bg-primary/10 text-primary',
            )}>
              <Bell className="h-3.5 w-3.5" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{n.title}</p>
              <p className="text-[10px] text-muted-foreground/50">{n.time}</p>
            </div>
            {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
          </motion.div>
        ))}
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className="space-y-5 lg:space-y-6"
    >
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight text-foreground">
            Good morning, Alex
          </h1>
          <p className="text-sm text-muted-foreground/60 mt-0.5">
            Here&apos;s your startup overview for today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl bg-accent/30 px-3 py-1.5 text-xs text-muted-foreground/60">
            <div className="h-1.5 w-1.5 rounded-full bg-success" />
            <span>All systems operational</span>
          </div>
          <Badge variant="gradient" size="lg">
            <Sparkles className="h-3 w-3" />
            AI-powered
          </Badge>
        </div>
      </div>

      {/* KPI Cards Row */}
      <StatsRow />

      {/* Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {/* Revenue Chart - spans 2 cols */}
        <div className="md:col-span-2 lg:col-span-2">
          <RevenueWidget />
        </div>
        {/* AI Insights - spans 1 col */}
        <div className="md:col-span-1">
          <AIInsightsWidget />
        </div>

        {/* Priority Tasks */}
        <div className="md:col-span-1">
          <TasksWidget />
        </div>
        {/* Upcoming Events */}
        <div className="md:col-span-1">
          <CalendarWidget />
        </div>
        {/* Investor Matches */}
        <div className="md:col-span-1">
          <InvestorMatchesWidget />
        </div>

        {/* Competitor Summary */}
        <div className="md:col-span-1">
          <CompetitorSummaryWidget />
        </div>
        {/* Alerts / Notifications */}
        <div className="md:col-span-1">
          <NotificationsWidget />
        </div>
        {/* Activity Feed */}
        <Card className="md:col-span-1">
          <CardHeader className="flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest platform events</CardDescription>
            </div>
            <Activity className="h-4 w-4 text-muted-foreground/50" strokeWidth={1.5} />
          </CardHeader>
          <CardContent className="space-y-2">
            {recentActivity.slice(0, 4).map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.015 }}
                className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-accent/30 cursor-pointer"
              >
                <div className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                  activity.type === 'ai' ? 'bg-primary/10 text-primary' :
                  activity.type === 'alert' ? 'bg-warning/10 text-warning' :
                  activity.type === 'success' ? 'bg-success/10 text-success' :
                  activity.type === 'match' ? 'bg-violet-500/10 text-violet-500' :
                  'bg-accent/50 text-muted-foreground',
                )}>
                  <Activity className="h-3.5 w-3.5" strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground leading-snug">{activity.action}</p>
                  <p className="text-[10px] text-muted-foreground/50 mt-0.5">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
