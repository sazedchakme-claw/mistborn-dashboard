'use client'

import { StatusDot } from './StatusDot'

interface CronJob {
  name: string
  enabled: boolean
  last_run: number | null
  last_status: string
  consecutive_errors: number
  next_run: number | null
}

function formatMs(ms: number | null): string {
  if (!ms) return '—'
  return new Date(ms).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export function CronJobsTable({ jobs }: { jobs: CronJob[] }) {
  if (!jobs || jobs.length === 0) {
    return <p className="text-[var(--text-secondary)] text-sm">No cron jobs found</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
            <th className="text-left py-2 pr-4 font-medium">Job</th>
            <th className="text-left py-2 pr-4 font-medium">Status</th>
            <th className="text-left py-2 pr-4 font-medium">Last Run</th>
            <th className="text-left py-2 font-medium">Next Run</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const jobStatus = !job.enabled ? 'disabled' :
              job.consecutive_errors > 0 ? 'error' : 'ok'
            return (
              <tr key={job.name} className="border-b border-[var(--border)]/50">
                <td className="py-2 pr-4">
                  <span className="font-mono text-xs">{job.name}</span>
                </td>
                <td className="py-2 pr-4">
                  <div className="flex items-center gap-2">
                    <StatusDot status={jobStatus} />
                    <span className="text-xs">
                      {!job.enabled ? 'disabled' : job.last_status}
                    </span>
                  </div>
                </td>
                <td className="py-2 pr-4 text-xs text-[var(--text-secondary)]">
                  {formatMs(job.last_run)}
                </td>
                <td className="py-2 text-xs text-[var(--text-secondary)]">
                  {formatMs(job.next_run)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
