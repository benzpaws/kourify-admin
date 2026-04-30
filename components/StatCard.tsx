interface Props {
  label: string
  value: string | number
  sub?: string
  green?: boolean
}

export default function StatCard({ label, value, sub, green }: Props) {
  return (
    <div
      className={`bg-[#1A1A1A] border rounded-xl p-5 ${
        green ? 'border-[rgba(15,181,122,0.3)]' : 'border-[#2A2A2A]'
      }`}
    >
      <p className="text-[#666666] text-[10px] font-mono uppercase tracking-widest mb-2">{label}</p>
      <p className={`text-2xl font-black ${green ? 'text-[#0FB57A]' : 'text-white'}`}>{value}</p>
      {sub && <p className="text-[#666666] text-xs mt-1">{sub}</p>}
    </div>
  )
}
