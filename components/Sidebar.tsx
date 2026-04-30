'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Car, Users, Package, ArrowUpCircle, Settings, LogOut } from 'lucide-react'

const nav = [
  { href: '/',            icon: LayoutDashboard, label: 'Dashboard'   },
  { href: '/drivers',     icon: Car,             label: 'Drivers'     },
  { href: '/senders',     icon: Users,           label: 'Senders'     },
  { href: '/orders',      icon: Package,         label: 'Orders'      },
  { href: '/withdrawals', icon: ArrowUpCircle,   label: 'Withdrawals' },
  { href: '/settings',    icon: Settings,        label: 'Settings'    },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  return (
    <aside className="w-60 min-h-screen bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-[#2A2A2A]">
        <h1 className="text-2xl font-black text-[#0FB57A] tracking-tight">KOURIFY</h1>
        <p className="text-[#666666] text-[10px] font-mono tracking-[0.2em] mt-0.5">ADMIN PANEL</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? 'bg-[rgba(15,181,122,0.08)] text-[#0FB57A] border-l-2 border-[#0FB57A] pl-[10px]'
                  : 'text-[#A0A0A0] hover:text-white hover:bg-[#0F0F0F] border-l-2 border-transparent'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[#2A2A2A]">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#666666] hover:text-red-400 hover:bg-[#0F0F0F] w-full transition-all"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  )
}
