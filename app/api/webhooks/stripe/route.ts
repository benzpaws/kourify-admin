import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { supabaseAdmin } from '@/lib/supabase-admin'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' })

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig  = req.headers.get('stripe-signature')!
  const secret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook error: ${err.message}` }, { status: 400 })
  }

  switch (event.type) {

    // ── Payment succeeded: mark order as active ───────────────────────────
    case 'payment_intent.succeeded': {
      const pi = event.data.object as Stripe.PaymentIntent
      await supabaseAdmin
        .from('orders')
        .update({ status: 'active' })
        .eq('stripe_payment_intent_id', pi.id)
      break
    }

    // ── Payment failed: mark order as cancelled ───────────────────────────
    case 'payment_intent.payment_failed': {
      const pi = event.data.object as Stripe.PaymentIntent
      await supabaseAdmin
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('stripe_payment_intent_id', pi.id)
      break
    }

    // ── Stripe Identity: verification session completed ───────────────────
    case 'identity.verification_session.verified': {
      const session = event.data.object as Stripe.Identity.VerificationSession
      const driverId = session.metadata?.driver_id
      if (driverId) {
        await supabaseAdmin
          .from('drivers')
          .update({ verification_status: 'verified', stripe_identity_session_id: session.id })
          .eq('id', driverId)
      }
      break
    }

    // ── Stripe Identity: verification failed ─────────────────────────────
    case 'identity.verification_session.requires_input': {
      const session = event.data.object as Stripe.Identity.VerificationSession
      const driverId = session.metadata?.driver_id
      if (driverId) {
        await supabaseAdmin
          .from('drivers')
          .update({
            verification_status: 'rejected',
            rejection_reason: 'Automatic verification failed. Please resubmit clear documents.',
            stripe_identity_session_id: session.id,
          })
          .eq('id', driverId)
      }
      break
    }

    // ── Stripe Connect: payout paid to driver ─────────────────────────────
    case 'payout.paid': {
      const payout = event.data.object as Stripe.Payout
      await supabaseAdmin
        .from('withdrawals')
        .update({ status: 'completed' })
        .eq('stripe_payout_id', payout.id)
      break
    }

    // ── Stripe Connect: payout failed ─────────────────────────────────────
    case 'payout.failed': {
      const payout = event.data.object as Stripe.Payout
      await supabaseAdmin
        .from('withdrawals')
        .update({ status: 'failed' })
        .eq('stripe_payout_id', payout.id)
      break
    }

    default:
      break
  }

  return NextResponse.json({ received: true })
}
