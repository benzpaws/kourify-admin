import { supabaseAdmin } from '@/lib/supabase-admin'
import Link from 'next/link'
import StatusBadge from '@/components/StatusBadge'

export const revalidate = 0

const TABS = ['all', 'pending', 'verified', 'rejected'] as const

export default async function DriversPage({
  searchParams,
}: {
  searchParams: { status?: string }
}) {
  const status = searchParams.status ?? 'all'

  let query = supabaseAdmin
    .from('drivers')
    .select('id, verification_status, license_plate, vehicle_make, vehicle_model, created_at, profiles(full_name, email, phone)')
    .order('created_at', { ascending: false })

  if (status !== 'all') {
    query = query.eq('verification_status', status)
  }

  const { data: drivers } = await query

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Drivers</h1>
        <p className="text-[#666666] text-sm mt-1">{drivers?.length ?? 0} drivers</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {TABS.map(t => (
          <Link
            key={t}
            href={t === 'all' ? '/drivers' : `/drivers?status=${t}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              status === t
                ? 'bg-[#0FB57A] text-white'
                : 'bg-[#1A1A1A] text-[#A0A0A0] border border-[#2A2A2A] hover:text-white hover:border-[#444]'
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
              {['Name', 'Phone', 'Vehicle', 'Plate', 'Status', 'Joined', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-mono text-[#666666] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!drivers?.length ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-[#666666]">No drivers found</td>
              </tr>
            ) : drivers.map((d: any) => (
              <tr key={d.id} className="border-b border-[#2A2A2A] hover:bg-[#0F0F0F] transition-colors">
                <td className="px-4 py-3">
                  <p className="text-sm text-white font-medium">{d.profiles?.full_name ?? '—'}</p>
                  <p className="text-xs text-[#666666] mt-0.5">{d.profiles?.email ?? '—'}</p>
                </td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">{d.profiles?.phone ?? '—'}</td>
                <td className="px-4 py-3 text-sm text-[#A0A0A0]">
                  {d.vehicle_make && d.vehicle_model ? `${d.vehicle_make} ${d.vehicle_model}` : '—'}
                </td>
                <td className="px-4 py-3 text-sm font-mono text-white">{d.license_plate ?? '—'}</td>
                <td className="px-4 py-3"><StatusBadge status={d.verification_status} /></td>
                <td className="px-4 py-3 text-xs text-[#666666] font-mono">
                  {new Date(d.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/drivers/${d.id}`} className="text-xs text-[#0FB57A] hover:underline whitespace-nowrap">
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
