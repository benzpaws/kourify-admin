const colors: Record<string, string> = {
  verified:   'bg-green-900/30  text-[#0FB57A]  border border-[rgba(15,181,122,0.3)]',
  pending:    'bg-yellow-900/30 text-yellow-400 border border-yellow-800',
  rejected:   'bg-red-900/30   text-red-400    border border-red-900',
  active:     'bg-blue-900/30  text-blue-400   border border-blue-900',
  completed:  'bg-green-900/30 text-[#0FB57A]  border border-[rgba(15,181,122,0.3)]',
  cancelled:  'bg-red-900/30   text-red-400    border border-red-900',
  processing: 'bg-yellow-900/30 text-yellow-400 border border-yellow-800',
  failed:     'bg-red-900/30   text-red-400    border border-red-900',
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
        colors[status] ?? 'bg-[#2A2A2A] text-[#A0A0A0] border border-[#2A2A2A]'
      }`}
    >
      {status}
    </span>
  )
}
