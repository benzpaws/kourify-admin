import { supabaseAdmin } from '@/lib/supabase-admin'
import StatusBadge from '@/components/StatusBadge'

export const revalidate = 0

export default async function WithdrawalsPage() {
  const { data: withdrawals } = await supabaseAdmin
    .from('withdrawals')
    .select('id, amount, status, bank_name, account_holder, created_at, profiles(full_name, email)')
    .order('created_at', { ascending: false })

  const totalPaid = withdrawals?.filter(w => w.status === 'completed').reduce((s, w) => s + Number(w.amount), 0) ?? 0
  const totalPending = withdrawals?.filter(w => w.status === 'processing').reduce((s, w) => s + Number(w.amount), 0) ?? 0

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Withdrawals</h1>
        <p className="text-[#666666] text-sm mt-1">{withdrawals?.length ?? 0} withdrawal requests</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
          <p className="text-[10px] text-[#666666] font-mono uppercase tracking-widest mb-2">Total Paid Out</p>
          <p className="text-2xl font-black text-[#0FB57A]">₾{totalPaid.toFixed(2)}</p>
        </div>
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
          <p className="text-[10px] text-[#666666] font-mono uppercase tracking-widest mb-2">Pending Payouts</p>
          <p className="text-2xl font-black text-yellow-400">₾{totalPending.toFixed(2)}</p>
        </div>
      </div>

      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#2A2A2A]">
              {['Driver', 'Account Holder', 'Bank', 'Amount', 'Status', 'Date'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!withdrawals?.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-16 text-center text-[#666666]">No withdrawals yet</td>
              </tr>
            ) : withdrawals.map((w: any) => (
              <tr key={w.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                <td className="px-4 py-3">
                  <p className="text-sm text-white font-medium">{w.profiles?.full_name ?? '—'}</p>
                  <p className="text-xs text-[#666666]">{w.profiles?.email ?? '—'}</p>
                </td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{w.account_holder ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{w.bank_name ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#0FB57A] font-mono font-bold">₾{Number(w.amount).toFixed(2)}</td>
                <td className="px-4 py-3"><StatusBadge status={w.status} /></td>
                <td className="px-4 py-3 text-xs text-[#666666] font-mono">{new Date(w.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
