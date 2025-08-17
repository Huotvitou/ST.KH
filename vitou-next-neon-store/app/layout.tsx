import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Vitou Neon Store — Digital Items',
  description: 'Game keys, DLCs, gift cards, subscriptions and software.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-text">
        <header className="topbar sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <img src="/logo.svg" alt="logo" className="w-6 h-6"/> Vitou Neon Store
            </Link>
            <nav className="flex items-center gap-3">
              <Link href="/" className="hover:opacity-100 opacity-90">Home</Link>
              <Link href="/products" className="hover:opacity-100 opacity-90">Products</Link>
              <Link href="/login" className="btn-ghost">Admin</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="text-center opacity-70 border-t border-[var(--line)] mt-12 py-6">
          © 2025 Vitou Store • Buy via Telegram @Vitouhuot
        </footer>
      </body>
    </html>
  )
}
