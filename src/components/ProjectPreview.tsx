import { Calendar, MapPin, PieChart, ShieldCheck } from 'lucide-react';
import type { PreviewVariant } from '../types/portfolio';

interface ProjectPreviewProps {
  variant: PreviewVariant;
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  return (
    <div
      className="hover-preview relative w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden flex flex-col justify-between p-4 space-y-3"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-editorial-grid opacity-30 pointer-events-none" />

      {/* Top metadata bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          System Architecture Summary
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent)]">
          <ShieldCheck className="h-3 w-3" />
          {variant === 'localmate' && 'MERN · Socket.io · node --test'}
          {variant === 'expenseiq' && 'MERN · Aggregations · Chart.js'}
          {variant === 'eventify' && 'MERN · OTP · node --test'}
        </span>
      </div>

      {/* Architecture Snapshot */}
      <div className="relative z-10 space-y-2.5">
        {variant === 'localmate' && (
          <>
            <div className="grid grid-cols-3 gap-2 text-center">
              {['Customer', 'Provider', 'Admin'].map((role) => (
                <div
                  key={role}
                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 px-2"
                >
                  <span className="font-mono text-[10px] text-[var(--accent)] block">RBAC</span>
                  <span className="text-xs font-medium text-[var(--text-primary)]">{role}</span>
                </div>
              ))}
            </div>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  8 Mongoose Models · Socket.io
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">4 Test Suites</span>
              </div>
              <p className="font-mono text-[10px] text-[var(--text-secondary)] truncate">
                auth.test.js · booking.test.js · rbac.test.js · security.test.js
              </p>
            </div>
          </>
        )}

        {variant === 'expenseiq' && (
          <>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 flex items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <span className="font-mono text-[10px] text-[var(--accent)] block">
                  MongoDB Aggregation Pipelines
                </span>
                <p className="text-xs font-medium text-[var(--text-primary)] truncate">
                  $match → $group → $sort → $project
                </p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  Category Totals · 6-Month Trends · Budget Limits
                </p>
              </div>
              <PieChart className="h-6 w-6 text-[var(--accent)] shrink-0" />
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-[var(--text-secondary)]">
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 truncate">
                JWT + Refresh Tokens
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 truncate">
                PDFKit · CSV · XLSX Export
              </div>
            </div>
          </>
        )}

        {variant === 'eventify' && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--accent)]">Auth &amp; Pay</span>
                  <Calendar className="h-3 w-3 text-[var(--text-muted)]" />
                </div>
                <p className="font-mono text-[10px] text-[var(--text-primary)] truncate">
                  SHA-256 6-Digit OTP
                </p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  Server Price Check
                </p>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 space-y-1">
                <span className="font-mono text-[10px] text-[var(--accent)] block">
                  Scoring Engine
                </span>
                <p className="font-mono text-[10px] text-[var(--text-primary)] truncate">
                  rankOpportunities()
                </p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  api + rec tests
                </p>
              </div>
            </div>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[10px] text-[var(--text-secondary)] truncate">
              /api/personal-events · /api/concert-events · /api/opportunities
            </div>
          </>
        )}
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
        <span>Verified from GitHub source</span>
        <span>Live on Vercel</span>
      </div>
    </div>
  );
}
