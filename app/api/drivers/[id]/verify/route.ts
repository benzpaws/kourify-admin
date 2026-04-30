import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { action, reason } = await req.json()

  if (action === 'approve') {
    const { error } = await supabaseAdmin
      .from('drivers')
      .update({ verification_status: 'verified', rejection_reason: null })
      .eq('id', params.id)

    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  } else if (action === 'reject') {
    const { error } = await supabaseAdmin
      .from('drivers')
      .update({ verification_status: 'rejected', rejection_reason: reason ?? 'No reason provided' })
      .eq('id', params.id)

    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  } else {
    return NextResponse.json({ ok: false, error: 'Invalid action' }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}
