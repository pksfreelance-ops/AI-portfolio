import React, { useState } from 'react';
import { getIcon } from '../utils/icons';

export interface AdminAnalyticsSummary {
  totalQueries: number;
  queriesPerHour: number;
  avgServerLatencyMs: number;
  p95ServerLatencyMs: number;
  dbPingMs: number;
  n8nPingMs: number;
  n8nHealthy: boolean;
  totalInteractions: number;
  interactionRatePct: number;
  errorRatePct: number;
  totalUsers: number;
  totalInquiries: number;
}

export interface AdminTimeSeriesPoint {
  label: string;
  queries: number;
  interactions: number;
  avgLatencyMs: number;
}

export interface AdminProjectBreakdownItem {
  projectId: string;
  label: string;
  queries: number;
  opens: number;
  quotaUsed: number;
  quotaMax: number;
}

export interface AdminEndpointSpeedItem {
  target: string;
  avgLatencyMs: number;
  count: number;
  errorCount: number;
}

export interface AdminAnalyticsData {
  range?: '24h' | '7d';
  summary: AdminAnalyticsSummary;
  timeSeries: AdminTimeSeriesPoint[];
  projectBreakdown: AdminProjectBreakdownItem[];
  endpointSpeeds: AdminEndpointSpeedItem[];
}

interface AdminAnalyticsPanelProps {
  analytics: AdminAnalyticsData | null;
  range: '24h' | '7d';
  onRangeChange: (nextRange: '24h' | '7d') => void;
  loading: boolean;
}

export const AdminAnalyticsPanel: React.FC<AdminAnalyticsPanelProps> = ({
  analytics,
  range,
  onRangeChange,
  loading,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (loading && !analytics) {
    return (
      <div className="py-16 text-center text-sm font-mono text-slate-600 dark:text-slate-400">
        Loading live performance &amp; telemetry analytics...
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="py-14 text-center text-sm font-mono text-slate-600 dark:text-slate-400">
        Analytics data is unavailable right now. Click Refresh to retry.
      </div>
    );
  }

  const { summary, timeSeries, projectBreakdown, endpointSpeeds } = analytics;

  // SVG Chart dimensions
  const width = 640;
  const height = 210;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxSeriesVal = Math.max(
    1,
    ...timeSeries.map((pt) => Math.max(pt.queries, pt.interactions))
  );

  const getX = (idx: number) => {
    if (timeSeries.length <= 1) return padLeft + plotW / 2;
    return padLeft + (idx / (timeSeries.length - 1)) * plotW;
  };

  const getY = (val: number) => padTop + plotH - (val / maxSeriesVal) * plotH;

  const queryPoints = timeSeries.map((pt, i) => `${getX(i)},${getY(pt.queries)}`).join(' ');
  const interactionPoints = timeSeries
    .map((pt, i) => `${getX(i)},${getY(pt.interactions)}`)
    .join(' ');

  const queryAreaPath =
    timeSeries.length > 0
      ? `M ${getX(0)},${padTop + plotH} L ${timeSeries
          .map((pt, i) => `${getX(i)},${getY(pt.queries)}`)
          .join(' L ')} L ${getX(timeSeries.length - 1)},${padTop + plotH} Z`
      : '';

  const interactionAreaPath =
    timeSeries.length > 0
      ? `M ${getX(0)},${padTop + plotH} L ${timeSeries
          .map((pt, i) => `${getX(i)},${getY(pt.interactions)}`)
          .join(' L ')} L ${getX(timeSeries.length - 1)},${padTop + plotH} Z`
      : '';

  const maxEndpointLatency = Math.max(100, ...endpointSpeeds.map((e) => e.avgLatencyMs));
  const hoveredPoint = hoveredIdx !== null ? timeSeries[hoveredIdx] : null;

  return (
    <div className="space-y-6">
      {/* Top Bar: Range Toggle + Live Health */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
            Live Telemetry Window
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
              summary.n8nHealthy
                ? 'bg-emerald-100/90 text-emerald-800 border-emerald-600/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30'
                : 'bg-rose-100 text-rose-800 border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/35'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                summary.n8nHealthy ? 'bg-emerald-600 dark:bg-emerald-400 animate-pulse' : 'bg-rose-500'
              }`}
            />
            n8n {summary.n8nHealthy ? 'Online' : 'Degraded'} ({summary.n8nPingMs}ms)
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F4F7F0] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300">
            DB Ping: {summary.dbPingMs}ms
          </span>
        </div>

        <div className="inline-flex rounded-xl p-1 bg-[#F4F7F0] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          {(['24h', '7d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onRangeChange(r)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                range === r
                  ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2419] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {r === '24h' ? 'Last 24h' : 'Last 7d'}
            </button>
          ))}
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
            <span>Query Rate</span>
            {getIcon('Zap', { size: 14, className: 'text-emerald-600 dark:text-emerald-400' })}
          </div>
          <div className="font-display font-extrabold text-2xl text-[#0F2419] dark:text-white">
            {summary.queriesPerHour}
            <span className="text-xs font-mono font-normal text-slate-500 dark:text-slate-400 ml-1">
              /hr
            </span>
          </div>
          <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 mt-1">
            {summary.totalQueries} demo queries in {range}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
            <span>Avg / P95 Speed</span>
            {getIcon('Activity', { size: 14, className: 'text-emerald-600 dark:text-emerald-400' })}
          </div>
          <div className="font-display font-extrabold text-2xl text-[#0F2419] dark:text-white">
            {summary.avgServerLatencyMs}
            <span className="text-xs font-mono font-normal text-slate-500 dark:text-slate-400 ml-1">
              ms
            </span>
          </div>
          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1">
            P95: {summary.p95ServerLatencyMs}ms • DB {summary.dbPingMs}ms
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
            <span>Interaction Rate</span>
            {getIcon('Users', { size: 14, className: 'text-emerald-600 dark:text-emerald-400' })}
          </div>
          <div className="font-display font-extrabold text-2xl text-[#0F2419] dark:text-white">
            {summary.interactionRatePct}%
          </div>
          <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 mt-1">
            {summary.totalInteractions} interactive events
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
            <span>Error &amp; Health</span>
            {getIcon('ShieldCheck', { size: 14, className: 'text-emerald-600 dark:text-emerald-400' })}
          </div>
          <div className="font-display font-extrabold text-2xl text-[#0F2419] dark:text-white">
            {summary.errorRatePct}%
            <span className="text-xs font-mono font-normal text-slate-500 dark:text-slate-400 ml-1">
              err
            </span>
          </div>
          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1">
            {summary.totalUsers} users • {summary.totalInquiries} inquiries
          </p>
        </div>
      </div>

      {/* Query Rate & User Interactions SVG Chart */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h4 className="font-display font-bold text-sm text-[#0F2419] dark:text-white">
              Query Rate &amp; User Interactions
            </h4>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Hover points to inspect bucket volume and average latency
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono">
            {hoveredPoint ? (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-200 border border-emerald-600/25 dark:border-emerald-400/30">
                {hoveredPoint.label}: {hoveredPoint.queries} queries • {hoveredPoint.interactions} interactions ({hoveredPoint.avgLatencyMs}ms)
              </span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  Queries
                </span>
                <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-cyan-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500 dark:bg-cyan-400" />
                  Interactions
                </span>
              </>
            )}
          </div>
        </div>

        {timeSeries.length === 0 ? (
          <div className="h-44 flex items-center justify-center text-xs font-mono text-slate-500 dark:text-slate-400">
            No telemetry events recorded in this window yet.
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[460px] h-52 select-none"
              role="img"
              aria-label="Query rate and user interactions chart"
            >
              <defs>
                <linearGradient id="queryAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="interactionAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = padTop + plotH * (1 - ratio);
                const tickVal = Math.round(maxSeriesVal * ratio);
                return (
                  <g key={ratio}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke="currentColor"
                      className="text-emerald-900/10 dark:text-white/10"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={padLeft - 6}
                      y={y + 3}
                      textAnchor="end"
                      className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
                    >
                      {tickVal}
                    </text>
                  </g>
                );
              })}

              {/* Areas */}
              <path d={interactionAreaPath} fill="url(#interactionAreaGrad)" />
              <path d={queryAreaPath} fill="url(#queryAreaGrad)" />

              {/* Lines */}
              {timeSeries.length > 1 && (
                <>
                  <polyline
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    points={interactionPoints}
                  />
                  <polyline
                    fill="none"
                    stroke="#059669"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    points={queryPoints}
                  />
                </>
              )}

              {/* Interactive Data Points + X Labels */}
              {timeSeries.map((pt, i) => {
                const cx = getX(i);
                const cyQ = getY(pt.queries);
                const cyI = getY(pt.interactions);
                const showLabel =
                  timeSeries.length <= 8 || i % Math.ceil(timeSeries.length / 8) === 0 || i === timeSeries.length - 1;
                return (
                  <g
                    key={pt.label}
                    onMouseEnter={() => setHoveredIdx(i)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    {hoveredIdx === i && (
                      <line
                        x1={cx}
                        y1={padTop}
                        x2={cx}
                        y2={padTop + plotH}
                        stroke="#059669"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cyI}
                      r={hoveredIdx === i ? 4.5 : 3}
                      fill="#14b8a6"
                      className="transition-all"
                    />
                    <circle
                      cx={cx}
                      cy={cyQ}
                      r={hoveredIdx === i ? 5 : 3.5}
                      fill="#059669"
                      className="transition-all"
                    />
                    <rect
                      x={cx - 12}
                      y={padTop}
                      width={24}
                      height={plotH}
                      fill="transparent"
                    />
                    {showLabel && (
                      <text
                        x={cx}
                        y={height - 8}
                        textAnchor="middle"
                        className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
                      >
                        {pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>

      {/* Bottom Grid: Endpoint Latency + Project Usage Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Server Speed / Endpoint Latency */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <h4 className="font-display font-bold text-sm text-[#0F2419] dark:text-white mb-1">
            Server Speed &amp; Endpoint Latency (ms)
          </h4>
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-4">
            Average upstream &amp; API response times
          </p>

          {endpointSpeeds.length === 0 ? (
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 py-6 text-center">
              No endpoint latency samples yet.
            </p>
          ) : (
            <div className="space-y-3">
              {endpointSpeeds.map((ep) => {
                const pct = Math.min(100, Math.round((ep.avgLatencyMs / maxEndpointLatency) * 100));
                const barColor =
                  ep.avgLatencyMs > 2500
                    ? 'bg-rose-500'
                    : ep.avgLatencyMs > 1000
                    ? 'bg-amber-500'
                    : 'bg-gradient-to-r from-emerald-600 to-teal-500';
                return (
                  <div key={ep.target} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#0F2419] dark:text-slate-200 truncate max-w-[60%]">
                        {ep.target}
                      </span>
                      <span className="text-emerald-800 dark:text-emerald-300 font-bold">
                        {ep.avgLatencyMs}ms
                        <span className="text-slate-500 dark:text-slate-400 font-normal ml-1.5">
                          ({ep.count} req{ep.errorCount > 0 ? `, ${ep.errorCount} err` : ''})
                        </span>
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-emerald-900/10 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Project Usage & Interaction Breakdown */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAFBF7] dark:bg-white/5 border border-emerald-900/10 dark:border-white/10">
          <h4 className="font-display font-bold text-sm text-[#0F2419] dark:text-white mb-1">
            Project Usage &amp; Interaction Breakdown
          </h4>
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-4">
            Queries, card opens, and cumulative quota consumption
          </p>

          {projectBreakdown.length === 0 ? (
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 py-6 text-center">
              No project activity recorded yet.
            </p>
          ) : (
            <div className="space-y-3.5">
              {projectBreakdown.map((proj) => {
                const quotaPct =
                  proj.quotaMax > 0
                    ? Math.min(100, Math.round((proj.quotaUsed / proj.quotaMax) * 100))
                    : 0;
                return (
                  <div
                    key={proj.projectId}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-emerald-900/10 dark:border-white/10 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="font-bold text-[#0F2419] dark:text-white">
                        {proj.label}
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-300">
                        {proj.queries} queries • {proj.opens} opens
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-emerald-900/10 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-teal-500"
                          style={{ width: `${quotaPct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 shrink-0">
                        {proj.quotaUsed} / {proj.quotaMax} SMS
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
