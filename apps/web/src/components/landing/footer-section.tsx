import Link from 'next/link'
import { Sparkles } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'API', 'Integrations', 'Changelog'],
  Modules: [
    'ForecastIQ',
    'PitchDoctor',
    'CompIntel',
    'Investor Finder',
    'Market Analyzer',
    'View All',
  ],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
}

export function FooterSection() {
  return (
    <footer className="relative border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="animate-fade-in-up lg:col-span-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold">StartOS</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              The AI operating system for modern startups.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <div key={category} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <h4 className="mb-4 text-sm font-semibold">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="animate-fade-in-up mt-16 rounded-2xl border border-border/50 bg-card/50 p-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h3 className="text-lg font-semibold">Stay ahead of the curve</h3>
              <p className="text-sm text-muted-foreground">
                Get startup insights, tips, and product updates.
              </p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="glass flex-1 rounded-full px-4 py-2.5 text-sm outline-none ring-1 ring-border transition-all focus:ring-primary"
              />
              <button className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} StartOS. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">
              Twitter
            </Link>
            <Link href="#" className="hover:text-foreground">
              LinkedIn
            </Link>
            <Link href="#" className="hover:text-foreground">
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
