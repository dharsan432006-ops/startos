import { Sidebar } from '@/components/dashboard/sidebar'
import { TopNav } from '@/components/dashboard/top-nav'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="relative flex flex-1 flex-col min-w-0">
        <TopNav />
        <main className="flex-1 overflow-auto p-4 lg:p-6 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
