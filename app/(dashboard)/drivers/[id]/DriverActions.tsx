'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  driverId: string
  currentStatus: string
}

export default function DriverActions({ driverId, currentStatus }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [showReject, setShowReject] = useState(false)
  const [reason, setReason] = useState('')

  async function callVerify(action: string, extra?: object) {
    setLoading(action)
    const res = await fetch(`/api/drivers/${driverId}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...extra }),
    })
    const data = await res.json()
    setLoading(null)
    if (data.ok) {
      router.refresh()
    } else {
      alert(`Error: ${data.error}`)
    }
  }

  if (currentStatus === 'verified') {
    return (
      <div className="bg-[rgba(15,181,122,0.08)] border border-[rgba(15,181,122,0.3)] rounded-xl p-5 flex items-center gap-3">
        <span className="text-[#0FB57A] text-lg">✓</span>
        <div>
          <p className="text-[#0FB57A] font-bold text-sm">Driver Verified</p>
          <p className="text-[#666666] text-xs mt-0.5">This driver is approved and active on the platform.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => callVerify('approve')}
          disabled={!!loading}
          className="flex-1 bg-[#0FB57A] hover:bg-[#0da06c] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
        >
          {loading === 'approve' ? (
            <span className="inline-flex items-center gap-2 justify-center">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Approving…
            </span>
          ) : '✓ Approve Driver'}
        </button>

        <button
          onClick={() => setShowReject(true)}
          disabled={!!loading}
          className="flex-1 bg-[#1A1A1A] hover:bg-red-900/20 border border-[#2A2A2A] hover:border-red-900 disabled:opacity-50 disabled:cursor-not-allowed text-white hover:text-red-400 font-bold py-3 rounded-xl transition-all"
        >
          ✕ Reject Driver
        </button>
      </div>

      {showReject && (
        <div className="bg-[#1A1A1A] border border-red-900/60 rounded-xl p-6 animate-in fade-in">
          <p className="text-white font-bold mb-1">Reason for rejection</p>
          <p className="text-[#666666] text-xs mb-3">This will be visible to the driver in the app.</p>
          <textarea
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="e.g. Documents are unclear, license is expired, information mismatch…"
            className="w-full bg-[#0F0F0F] border border-[#2A2A2A] focus:border-red-700 rounded-lg px-4 py-3 text-white text-sm resize-none h-24 focus:outline-none transition-colors"
          />
          <div className="flex gap-3 mt-3">
            <button
              onClick={() => callVerify('reject', { reason })}
              disabled={!reason.trim() || loading === 'reject'}
              className="bg-red-700 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-6 py-2 rounded-lg text-sm transition-colors"
            >
              {loading === 'reject' ? 'Rejecting…' : 'Confirm Reject'}
            </button>
            <button
              onClick={() => { setShowReject(false); setReason('') }}
              className="bg-[#2A2A2A] text-[#A0A0A0] hover:text-white font-medium px-6 py-2 rounded-lg text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
