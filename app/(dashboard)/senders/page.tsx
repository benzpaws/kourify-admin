import { supabaseAdmin } from '@/lib/supabase-admin'

export const revalidate = 0

export default async function SendersPage() {
  const { data: senders } = await supabaseAdmin
    .from('senders')
    .select('id, total_orders, total_spent, created_at, profiles(full_name, email, phone)')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Senders</h1>
        <p className="text-[#666666] text-sm mt-1">{senders?.length ?? 0} registered senders</p>
      </div>

      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#2A2A2A]">
              {['Name', 'Email', 'Phone', 'Total Orders', 'Total Spent', 'Joined'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!senders?.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-16 text-center text-[#666666]">No senders yet</td>
              </tr>
            ) : senders.map((s: any) => (
              <tr key={s.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                <td className="px-4 py-3 text-sm text-white font-medium">{s.profiles?.full_name ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{s.profiles?.email ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{s.profiles?.phone ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-white font-mono">{s.total_orders}</td>
                <td className="px-4 py-3 text-sm text-[#0FB57A] font-mono font-bold">₾{Number(s.total_spent).toFixed(2)}</td>
                <td className="px-4 py-3 text-xs text-[#666666] font-mono">{new Date(s.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
