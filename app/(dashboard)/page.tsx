import { supabaseAdmin } from '@/lib/supabase-admin'
import StatCard from '@/components/StatCard'
import StatusBadge from '@/components/StatusBadge'
import Link from 'next/link'

export const revalidate = 30

export default async function DashboardPage() {
  const [
    { count: totalUsers },
    { count: totalDrivers },
    { count: pendingKyc },
    { count: activeOrders },
    { data: recentOrders },
    { data: recentDrivers },
  ] = await Promise.all([
    supabaseAdmin.from('profiles').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('drivers').select('*', { count: 'exact', head: true }),
    supabaseAdmin.from('drivers').select('*', { count: 'exact', head: true }).eq('verification_status', 'pending'),
    supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabaseAdmin
      .from('orders')
      .select('id, from_address, to_address, amount_gel, status, created_at')
      .order('created_at', { ascending: false })
      .limit(8),
    supabaseAdmin
      .from('drivers')
      .select('id, verification_status, created_at, profiles(full_name, email)')
      .order('created_at', { ascending: false })
      .limit(5),
  ])

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="text-[#666666] text-sm mt-1">KOURIFY platform overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Users"      value={totalUsers  ?? 0} />
        <StatCard label="Total Drivers"    value={totalDrivers ?? 0} />
        <StatCard
          label="Pending KYC"
          value={pendingKyc ?? 0}
          sub={Number(pendingKyc) > 0 ? 'Need review' : 'All clear'}
          green={Number(pendingKyc) > 0}
        />
        <StatCard label="Active Orders"    value={activeOrders ?? 0} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#2A2A2A] flex items-center justify-between">
            <h2 className="text-white font-bold">Recent Orders</h2>
            <Link href="/orders" className="text-xs text-[#0FB57A] hover:underline">View all →</Link>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2A]">
                {['From', 'To', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!recentOrders?.length ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[#666666] text-sm">No orders yet</td>
                </tr>
              ) : recentOrders.map((o: any) => (
                <tr key={o.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                  <td className="px-4 py-3 text-sm text-white truncate max-w-[100px]">{o.from_address}</td>
                  <td className="px-4 py-3 text-sm text-[#A0A0A0] truncate max-w-[100px]">{o.to_address}</td>
                  <td className="px-4 py-3 text-sm text-[#0FB57A] font-mono font-bold">₾{Number(o.amount_gel).toFixed(2)}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-4 py-3 text-xs text-[#666666] font-mono">{new Date(o.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Drivers */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#2A2A2A] flex items-center justify-between">
            <h2 className="text-white font-bold">Recent Driver Signups</h2>
            <Link href="/drivers" className="text-xs text-[#0FB57A] hover:underline">View all →</Link>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2A]">
                {['Name', 'Email', 'KYC', 'Joined'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!recentDrivers?.length ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-[#666666] text-sm">No drivers yet</td>
                </tr>
              ) : recentDrivers.map((d: any) => (
                <tr key={d.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                  <td className="px-4 py-3 text-sm text-white">{d.profiles?.full_name ?? '—'}</td>
                  <td className="px-4 py-3 text-sm text-[#A0A0A0] truncate max-w-[130px]">{d.profiles?.email ?? '—'}</td>
                  <td className="px-4 py-3"><StatusBadge status={d.verification_status} /></td>
                  <td className="px-4 py-3 text-xs text-[#666666] font-mono">{new Date(d.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
