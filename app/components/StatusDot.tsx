'use client'

export function StatusDot({ status }: { status: string }) {
  const color =
    status === 'ok' ? 'bg-allomancy-green' :
    status === 'degraded' || status === 'delayed' ? 'bg-allomancy-yellow' :
    status === 'error' ? 'bg-allomancy-red' :
    'bg-gray-500'

  const glow =
    status === 'ok' ? 'shadow-[0_0_8px_rgba(34,197,94,0.5)]' :
    status === 'degraded' || status === 'delayed' ? 'shadow-[0_0_8px_rgba(234,179,8,0.5)]' :
    status === 'error' ? 'shadow-[0_0_8px_rgba(239,68,68,0.5)]' :
    ''

  return (
    <span
      className={`inline-block w-2.5 h-2.5 rounded-full ${color} ${glow} ${status === 'ok' ? '' : 'animate-pulse-slow'}`}
    />
  )
}
