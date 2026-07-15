'use client'

import { motion } from 'framer-motion'
import { Settings2, CreditCard, Key, User, Users, Bell, Palette, Shield, Globe, Link, LogOut, Sparkles } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button, Badge, Input } from '@startos/ui'

const settingsSections = [
  {
    icon: User,
    title: 'Profile',
    desc: 'Update your personal information and avatar',
    items: [
      { label: 'Full Name', value: 'Alex Turner', type: 'text' },
      { label: 'Email', value: 'alex@startos.ai', type: 'email' },
      { label: 'Role', value: 'CEO & Co-Founder', type: 'text' },
    ],
  },
  {
    icon: Users,
    title: 'Team',
    desc: 'Manage your workspace members',
    items: [
      { label: 'Team Size', value: '10 members', type: 'badge' },
      { label: 'Invite Link', value: 'startos.ai/invite/abc123', type: 'copy' },
    ],
  },
  {
    icon: CreditCard,
    title: 'Billing',
    desc: 'Manage subscription and payment methods',
    items: [
      { label: 'Current Plan', value: 'Professional', type: 'badge' },
      { label: 'Monthly Cost', value: '$99/month', type: 'text' },
      { label: 'Payment Method', value: 'Visa ending in 4242', type: 'text' },
    ],
  },
  {
    icon: Key,
    title: 'API Keys',
    desc: 'Manage your API access tokens',
    items: [
      { label: 'Production Key', value: 'sk_prod_••••••••••••••••', type: 'key' },
      { label: 'Test Key', value: 'sk_test_••••••••••••••••', type: 'key' },
    ],
  },
]

export default function SettingsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="space-y-5 lg:space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-500 to-slate-600 shadow-lg shadow-slate-500/20">
          <Settings2 className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground/60">Manage your account, team, and workspace settings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
        {settingsSections.map((section, i) => (
          <motion.div key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
            <Card className="h-full">
              <CardHeader className="flex-row items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <section.icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <CardTitle>{section.title}</CardTitle>
                  <CardDescription>{section.desc}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {section.items.map((item) => (
                  <div key={item.label}>
                    <p className="text-[10px] font-medium text-muted-foreground/50 uppercase tracking-wider mb-1">{item.label}</p>
                    {item.type === 'badge' ? (
                      <Badge variant="secondary" size="md">{item.value}</Badge>
                    ) : item.type === 'key' ? (
                      <div className="flex items-center gap-2">
                        <code className="flex-1 rounded-lg bg-accent/40 px-2.5 py-1.5 text-xs font-mono text-muted-foreground">{item.value}</code>
                        <Button variant="ghost" size="icon-xs"><Link className="h-3 w-3" /></Button>
                      </div>
                    ) : (
                      <Input value={item.value} readOnly className="text-sm" />
                    )}
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-2">Edit {section.title}</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardContent className="flex items-center justify-between p-4 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10">
              <LogOut className="h-4 w-4 text-destructive" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Danger Zone</p>
              <p className="text-xs text-muted-foreground/60">Permanently delete your workspace and all data</p>
            </div>
          </div>
          <Button variant="destructive" size="sm">Delete Workspace</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
