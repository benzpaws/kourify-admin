export default function SettingsPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '—'
  const stripeKey   = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ''
  const stripeMode  = stripeKey.startsWith('pk_live') ? 'Live 🟢' : 'Test 🟡'
  const adminEmail  = process.env.ADMIN_EMAIL ?? '—'
  const webhookSet  = (process.env.STRIPE_WEBHOOK_SECRET ?? '').startsWith('whsec_your')
    ? '⚠️  Not configured'
    : '✓  Configured'

  const items = [
    { label: 'Supabase Project',  value: supabaseUrl },
    { label: 'Stripe Mode',       value: stripeMode  },
    { label: 'Admin Email',       value: adminEmail  },
    { label: 'Stripe Webhooks',   value: webhookSet  },
    { label: 'Node Environment',  value: process.env.NODE_ENV ?? 'development' },
  ]

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Settings</h1>
        <p className="text-[#666666] text-sm mt-1">Platform configuration overview</p>
      </div>

      <div className="space-y-3">
        {items.map(({ label, value }) => (
          <div
            key={label}
            className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 flex items-center justify-between"
          >
            <span className="text-[#A0A0A0] text-sm">{label}</span>
            <span className="text-white text-sm font-mono truncate max-w-[280px] text-right">{value}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-[rgba(15,181,122,0.06)] border border-[rgba(15,181,122,0.2)] rounded-xl p-5">
        <p className="text-[#0FB57A] font-bold text-sm mb-1">Next step: Stripe Webhook</p>
        <p className="text-[#A0A0A0] text-xs leading-relaxed">
          Once your dashboard is deployed, go to{' '}
          <span className="text-white font-mono">stripe.com → Developers → Webhooks</span>{' '}
          and add your Vercel URL as an endpoint. Then paste the webhook secret into your Vercel environment variables.
        </p>
      </div>
    </div>
  )
}
