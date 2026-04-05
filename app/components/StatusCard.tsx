'use client'

import { StatusDot } from './StatusDot'

interface StatusCardProps {
  title: string
  status: string
  children: React.ReactNode
  lastUpdated?: string | null
  nextExpected?: string | null
}

function formatTime(ts: string | number | null | undefined): string {
  if (!ts) return '—'
  const d = typeof ts === 'number' ? new Date(ts) : new Date(ts)
  if (isNaN(d.getTime())) return '—'
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export function StatusCard({ title, status, children, lastUpdated, nextExpected }: StatusCardProps) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:border-mist-600/40 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {title}
        </h3>
        <StatusDot status={status} />
      </div>
      <div className="space-y-2 text-sm">
        {children}
      </div>
      {(lastUpdated || nextExpected) && (
        <div className="mt-3 pt-3 border-t border-[var(--border)] flex justify-between text-xs text-[var(--text-secondary)]">
          {lastUpdated && <span>Updated: {formatTime(lastUpdated)}</span>}
          {nextExpected && <span>Next: {formatTime(nextExpected)}</span>}
        </div>
      )}
    </div>
  )
}
