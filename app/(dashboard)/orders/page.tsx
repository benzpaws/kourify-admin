import { supabaseAdmin } from '@/lib/supabase-admin'
import Link from 'next/link'
import StatusBadge from '@/components/StatusBadge'

export const revalidate = 0

const TABS = ['all', 'pending', 'active', 'completed', 'cancelled'] as const

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string } }) {
  const status = searchParams.status ?? 'all'

  let query = supabaseAdmin
    .from('orders')
    .select(`
      id, from_address, to_address, amount_gel, status, vehicle_type, created_at,
      sender:profiles!orders_sender_id_fkey(full_name),
      driver:profiles!orders_driver_id_fkey(full_name)
    `)
    .order('created_at', { ascending: false })

  if (status !== 'all') query = query.eq('status', status)

  const { data: orders } = await query

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Orders</h1>
        <p className="text-[#666666] text-sm mt-1">{orders?.length ?? 0} orders</p>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {TABS.map(t => (
          <Link
            key={t}
            href={t === 'all' ? '/orders' : `/orders?status=${t}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              status === t
                ? 'bg-[#0FB57A] text-white'
                : 'bg-[#1A1A1A] text-[#A0A0A0] border border-[#2A2A2A] hover:text-white'
            }`}
          >
            {t}
          </Link>
        ))}
      </div>

      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#2A2A2A]">
              {['From', 'To', 'Sender', 'Driver', 'Vehicle', 'Amount', 'Status', 'Date'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!orders?.length ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center text-[#666666]">No orders found</td>
              </tr>
            ) : orders.map((o: any) => (
              <tr key={o.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                <td className="px-4 py-3 text-sm text-white truncate max-w-[100px]">{o.from_address}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0] truncate max-w-[100px]">{o.to_address}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{o.sender?.full_name ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{o.driver?.full_name ?? '—'}</td>
                <td className="px-4 py-3 text-xs text-[#666666] capitalize font-mono">{o.vehicle_type}</td>
                <td className="px-4 py-3 text-sm text-[#0FB57A] font-mono font-bold">₾{Number(o.amount_gel).toFixed(2)}</td>
                <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3 text-xs text-[#666666] font-mono">{new Date(o.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
