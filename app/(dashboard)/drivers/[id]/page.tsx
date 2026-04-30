import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import StatusBadge from '@/components/StatusBadge'
import DriverActions from './DriverActions'

export const revalidate = 0

export default async function DriverDetailPage({ params }: { params: { id: string } }) {
  const { data: driver } = await supabaseAdmin
    .from('drivers')
    .select('*, profiles(full_name, email, phone, created_at)')
    .eq('id', params.id)
    .single()

  if (!driver) notFound()

  const { data: documents } = await supabaseAdmin
    .from('driver_documents')
    .select('*')
    .eq('driver_id', params.id)
    .order('created_at', { ascending: true })

  const profile = (driver as any).profiles

  return (
    <div className="p-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <Link href="/drivers" className="text-xs text-[#666666] hover:text-[#0FB57A] transition-colors mb-2 inline-block">
            ← Back to Drivers
          </Link>
          <h1 className="text-2xl font-black text-white">{profile?.full_name ?? 'Unknown Driver'}</h1>
          <p className="text-[#666666] text-sm mt-1">{profile?.email}</p>
        </div>
        <StatusBadge status={driver.verification_status} />
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <h2 className="text-white font-bold mb-4">Personal Information</h2>
          <dl className="space-y-3">
            {[
              ['Full Name', profile?.full_name ?? '—'],
              ['Email',     profile?.email    ?? '—'],
              ['Phone',     profile?.phone    ?? '—'],
              ['Joined',    profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] text-[#666666] font-mono uppercase tracking-wider">{k}</dt>
                <dd className="text-white text-sm mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <h2 className="text-white font-bold mb-4">Vehicle Information</h2>
          <dl className="space-y-3">
            {[
              ['Make',    driver.vehicle_make  ?? '—'],
              ['Model',   driver.vehicle_model ?? '—'],
              ['Colour',  driver.vehicle_color ?? '—'],
              ['Year',    driver.vehicle_year  ?? '—'],
              ['Plate',   driver.license_plate ?? '—'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] text-[#666666] font-mono uppercase tracking-wider">{k}</dt>
                <dd className="text-white text-sm mt-0.5 font-mono">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Documents */}
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 mb-6">
        <h2 className="text-white font-bold mb-4">Uploaded Documents</h2>
        {!documents?.length ? (
          <p className="text-[#666666] text-sm">No documents uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {documents.map((doc: any) => (
              <div key={doc.id} className="bg-[#0F0F0F] border border-[#2A2A2A] rounded-lg p-4">
                <p className="text-[10px] text-[#666666] font-mono uppercase tracking-wider mb-2">
                  {doc.doc_type.replace('_', ' ')}
                </p>
                <StatusBadge status={doc.verification_status} />
                {doc.storage_url && (
                  <a
                    href={doc.storage_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block mt-3 text-xs text-[#0FB57A] hover:underline"
                  >
                    View document →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rejection reason */}
      {driver.rejection_reason && (
        <div className="bg-red-900/10 border border-red-900/50 rounded-xl p-5 mb-6">
          <p className="text-[10px] text-red-400 font-mono uppercase tracking-wider mb-1.5">Previous Rejection Reason</p>
          <p className="text-white text-sm">{driver.rejection_reason}</p>
        </div>
      )}

      {/* Actions */}
      <DriverActions driverId={params.id} currentStatus={driver.verification_status} />
    </div>
  )
}
