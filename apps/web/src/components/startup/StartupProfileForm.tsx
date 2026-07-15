'use client'

import { useState } from 'react'
import { useUpdateStartupProfile } from '@/lib/hooks/useStartupProfile'
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@startos/ui'
import { Save, Building2, Globe, Target, Users, DollarSign, TrendingUp, Shield, User } from 'lucide-react'

interface StartupProfileFormProps {
  initialData?: Record<string, unknown> | null
  onSaved?: () => void
}

const SECTIONS = [
  { id: 'basic', label: 'Basic Info', icon: Building2 },
  { id: 'market', label: 'Market', icon: Target },
  { id: 'team', label: 'Team & Traction', icon: Users },
  { id: 'financial', label: 'Financials', icon: DollarSign },
  { id: 'fundraising', label: 'Fundraising', icon: TrendingUp },
  { id: 'founder', label: 'Founder', icon: User },
]

export function StartupProfileForm({ initialData, onSaved }: StartupProfileFormProps) {
  const [activeSection, setActiveSection] = useState('basic')
  const updateProfile = useUpdateStartupProfile()
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    if (initialData) {
      const data: Record<string, string> = {}
      for (const [key, value] of Object.entries(initialData)) {
        data[key] = value !== null && value !== undefined ? String(value) : ''
      }
      return data
    }
    return {}
  })

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSave = async () => {
    try {
      await updateProfile.mutateAsync(formData as unknown as Record<string, unknown>)
      onSaved?.()
    } catch {
      console.error('Failed to save profile')
    }
  }

  return (
    <div className="flex gap-6">
      <div className="w-56 shrink-0">
        <nav className="space-y-1">
          {SECTIONS.map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="flex-1 space-y-6">
        {activeSection === 'basic' && (
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Startup Name" value={formData.startupName || ''} onChange={handleChange('startupName')} />
              <Input label="Website" value={formData.website || ''} onChange={handleChange('website')} />
              <Input label="Description" value={formData.description || ''} onChange={handleChange('description')} />
              <Input label="Industry" value={formData.industry || ''} onChange={handleChange('industry')} />
              <Input label="Sub-Industry" value={formData.subIndustry || ''} onChange={handleChange('subIndustry')} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Business Model" value={formData.businessModel || ''} onChange={handleChange('businessModel')} />
                <Input label="Stage" value={formData.stage || ''} onChange={handleChange('stage')} />
                <Input label="Founding Year" value={formData.foundingYear || ''} onChange={handleChange('foundingYear')} />
                <Input label="Headquarters" value={formData.headquarters || ''} onChange={handleChange('headquarters')} />
              </div>
            </CardContent>
          </Card>
        )}

        {activeSection === 'market' && (
          <Card>
            <CardHeader>
              <CardTitle>Market Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Target Market" value={formData.targetMarket || ''} onChange={handleChange('targetMarket')} />
              <Input label="Target Customer" value={formData.targetCustomer || ''} onChange={handleChange('targetCustomer')} />
              <Input label="Problem Statement" value={formData.problemStatement || ''} onChange={handleChange('problemStatement')} />
              <Input label="Solution" value={formData.solution || ''} onChange={handleChange('solution')} />
              <Input label="Unique Value Proposition" value={formData.uniqueValueProposition || ''} onChange={handleChange('uniqueValueProposition')} />
              <Input label="Revenue Model" value={formData.revenueModel || ''} onChange={handleChange('revenueModel')} />
              <Input label="Main Competitors" value={formData.competitors || ''} onChange={handleChange('competitors')} />
            </CardContent>
          </Card>
        )}

        {activeSection === 'team' && (
          <Card>
            <CardHeader>
              <CardTitle>Team & Traction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Team Size" value={formData.teamSize || ''} onChange={handleChange('teamSize')} type="number" />
              <Input label="Number of Users/Customers" value={formData.userCount || ''} onChange={handleChange('userCount')} type="number" />
              <Input label="Monthly Growth Rate (%)" value={formData.monthlyGrowthRate || ''} onChange={handleChange('monthlyGrowthRate')} type="number" />
              <Input label="Churn Rate (%)" value={formData.churnRate || ''} onChange={handleChange('churnRate')} type="number" />
            </CardContent>
          </Card>
        )}

        {activeSection === 'financial' && (
          <Card>
            <CardHeader>
              <CardTitle>Financial Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Current Monthly Revenue ($)" value={formData.currentMonthlyRevenue || ''} onChange={handleChange('currentMonthlyRevenue')} type="number" />
              <Input label="Monthly Expenses ($)" value={formData.monthlyExpenses || ''} onChange={handleChange('monthlyExpenses')} type="number" />
              <Input label="Funding Raised So Far ($)" value={formData.fundingRaised || ''} onChange={handleChange('fundingRaised')} type="number" />
            </CardContent>
          </Card>
        )}

        {activeSection === 'fundraising' && (
          <Card>
            <CardHeader>
              <CardTitle>Fundraising Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Current Funding Target ($)" value={formData.currentFundingTarget || ''} onChange={handleChange('currentFundingTarget')} type="number" />
              <Input label="Intended Use of Funds" value={formData.intendedUseOfFunds || ''} onChange={handleChange('intendedUseOfFunds')} />
            </CardContent>
          </Card>
        )}

        {activeSection === 'founder' && (
          <Card>
            <CardHeader>
              <CardTitle>Founder Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Founder Name" value={formData.founderName || ''} onChange={handleChange('founderName')} />
              <Input label="Founder Email" value={formData.founderEmail || ''} onChange={handleChange('founderEmail')} type="email" />
              <Input label="Founder LinkedIn" value={formData.founderLinkedIn || ''} onChange={handleChange('founderLinkedIn')} />
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end">
          <Button onClick={handleSave} loading={updateProfile.isPending} leftIcon={<Save className="h-4 w-4" />}>
            Save Profile
          </Button>
        </div>
      </div>
    </div>
  )
}
