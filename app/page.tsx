'use client'

import { useEffect, useState, useCallback } from 'react'
import { StatusCard } from './components/StatusCard'
import { CronJobsTable } from './components/CronJobsTable'
import { StatusDot } from './components/StatusDot'

interface StatusData {
  sazed?: {
    heartbeat?: any
    newsletter?: any
    cron?: any
    plaud?: any
    autoharness?: any
  }
  system?: any
  pushed_at?: string
  updatedAt?: string
  error?: string
}

export default function Dashboard() {
  const [data, setData] = useState<StatusData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'sazed' | 'system'>('sazed')
  const [lastFetch, setLastFetch] = useState<Date | null>(null)

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/status')
      const json = await res.json()
      if (json.error) {
        setError(json.error)
        setData(null)
      } else {
        setData(json)
        setError(null)
      }
      setLastFetch(new Date())
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatus()
    const interval = setInterval(fetchStatus, 60_000)
    return () => clearInterval(interval)
  }, [fetchStatus])

  const sazed = data?.sazed
  const system = data?.system

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="text-mist-400">⚙</span> Mistborn Dashboard
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Crew status at a glance
          </p>
        </div>
        <div className="text-right text-xs text-[var(--text-secondary)]">
          {lastFetch && (
            <p>Refreshed: {lastFetch.toLocaleTimeString()}</p>
          )}
          <p className="mt-1">Auto-refresh: 60s</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[var(--border)]">
        <button
          onClick={() => setTab('sazed')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === 'sazed'
              ? 'text-mist-400 border-b-2 border-mist-400'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          🔱 Sazed
        </button>
        <button
          onClick={() => setTab('system')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors ${
            tab === 'system'
              ? 'text-mist-400 border-b-2 border-mist-400'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          ⚙️ System
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-20 text-[var(--text-secondary)]">
          <div className="animate-spin inline-block w-6 h-6 border-2 border-mist-400 border-t-transparent rounded-full mb-3" />
          <p>Loading status...</p>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="rounded-xl border border-allomancy-red/30 bg-allomancy-red/10 p-4 mb-6">
          <p className="text-allomancy-red text-sm font-medium">⚠ {error}</p>
          {!data && (
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              No data available yet. The status pusher may not have run.
            </p>
          )}
        </div>
      )}

      {/* Sazed Tab */}
      {!loading && tab === 'sazed' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Heartbeat */}
            <StatusCard
              title="Heartbeat"
              status={sazed?.heartbeat?.status || 'unknown'}
              lastUpdated={sazed?.heartbeat?.last_fired}
              nextExpected={sazed?.heartbeat?.next_due}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">💓</span>
                <span className="capitalize font-medium">
                  {sazed?.heartbeat?.status || 'Unknown'}
                </span>
              </div>
              {sazed?.heartbeat?.interval_minutes && (
                <p className="text-[var(--text-secondary)]">
                  Interval: {sazed.heartbeat.interval_minutes}m
                </p>
              )}
            </StatusCard>

            {/* Newsletter */}
            <StatusCard
              title="Newsletter"
              status={sazed?.newsletter?.status || 'unknown'}
              lastUpdated={sazed?.newsletter?.last_run}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">📰</span>
                <span className="capitalize font-medium">
                  {sazed?.newsletter?.status || 'Unknown'}
                </span>
              </div>
              {sazed?.newsletter?.total_processed !== undefined && (
                <p className="text-[var(--text-secondary)]">
                  Processed: {sazed.newsletter.total_processed}
                </p>
              )}
              {sazed?.newsletter?.pending !== undefined && sazed.newsletter.pending > 0 && (
                <p className="text-allomancy-yellow">
                  ⚡ {sazed.newsletter.pending} pending
                </p>
              )}
            </StatusCard>

            {/* Plaud Sync */}
            <StatusCard
              title="Plaud Sync"
              status={sazed?.plaud?.status || 'unknown'}
              lastUpdated={sazed?.plaud?.last_run}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🎙️</span>
                <span className="capitalize font-medium">
                  {sazed?.plaud?.status || 'Unknown'}
                </span>
              </div>
              {sazed?.plaud?.consecutive_errors != null && sazed.plaud.consecutive_errors > 0 && (
                <p className="text-allomancy-red">
                  ⚠ {sazed?.plaud?.consecutive_errors} consecutive errors
                </p>
              )}
              {sazed?.plaud?.summary && (
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {sazed?.plaud?.summary}
                </p>
              )}
            </StatusCard>

            {/* Auto-Harness */}
            <StatusCard
              title="Auto-Harness"
              status={sazed?.autoharness?.status || 'unknown'}
              lastUpdated={sazed?.autoharness?.last_run}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🏋️</span>
                <span className="capitalize font-medium">
                  {sazed?.autoharness?.status || 'Unknown'}
                </span>
              </div>
              {sazed?.autoharness?.weighted_score !== undefined && (
                <div className="mt-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Score</span>
                    <span className="font-mono">{(sazed.autoharness.weighted_score * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-[var(--bg-primary)] rounded-full h-1.5">
                    <div
                      className="bg-mist-500 h-1.5 rounded-full transition-all"
                      style={{ width: `${Math.min(sazed.autoharness.weighted_score * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
              {sazed?.autoharness?.total_iterations !== undefined && (
                <p className="text-[var(--text-secondary)]">
                  Iterations: {sazed.autoharness.total_iterations}
                </p>
              )}
            </StatusCard>
          </div>

          {/* Cron Jobs Table */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Cron Jobs
              </h3>
              <div className="flex items-center gap-2">
                <StatusDot status={sazed?.cron?.status || 'unknown'} />
                <span className="text-xs text-[var(--text-secondary)]">
                  {sazed?.cron?.total_jobs || 0} jobs
                  {sazed?.cron?.error_count != null && sazed.cron.error_count > 0 && (
                    <span className="text-allomancy-yellow ml-1">
                      ({sazed?.cron?.error_count} with errors)
                    </span>
                  )}
                </span>
              </div>
            </div>
            <CronJobsTable jobs={sazed?.cron?.jobs || []} />
          </div>
        </div>
      )}

      {/* System Tab */}
      {!loading && tab === 'system' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gateway */}
            <StatusCard
              title="Gateway"
              status={system?.status || 'unknown'}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🚪</span>
                <span className="capitalize font-medium">
                  {system?.gateway_running ? 'Running' : 'Down'}
                </span>
              </div>
              {system?.openclaw_version && (
                <p className="text-[var(--text-secondary)]">
                  Version: {system.openclaw_version}
                </p>
              )}
            </StatusCard>

            {/* API Health */}
            <StatusCard
              title="Worker API"
              status="ok"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">☁️</span>
                <span className="font-medium">Online</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] font-mono break-all">
                mistboarn-crew-status-api.sazed-chak-me.workers.dev
              </p>
            </StatusCard>

            {/* Last Commit */}
            <StatusCard
              title="Last Commit"
              status={system?.last_commit ? 'ok' : 'unknown'}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">📝</span>
                <span className="font-mono text-xs break-all">
                  {system?.last_commit || 'No commit data'}
                </span>
              </div>
            </StatusCard>

            {/* Data Freshness */}
            <StatusCard
              title="Data Freshness"
              status={data?.pushed_at ? 'ok' : 'unknown'}
              lastUpdated={data?.pushed_at}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🕐</span>
                <span className="font-medium">
                  {data?.pushed_at ? 'Current' : 'No data'}
                </span>
              </div>
              {data?.updatedAt && (
                <p className="text-xs text-[var(--text-secondary)]">
                  KV updated: {new Date(data.updatedAt).toLocaleString()}
                </p>
              )}
            </StatusCard>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 text-center text-xs text-[var(--text-secondary)]">
        <p>Mistborn Dashboard • Powered by Cloudflare Workers + KV</p>
        <p className="mt-1 opacity-60">
          &quot;The past is written, the future is left for us to write.&quot;
        </p>
      </div>
    </div>
  )
}
