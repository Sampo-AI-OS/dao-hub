// src/components/Ecosystem.js
// Digital UN — SAMPO AI OS Ecosystem Map
import React, { useEffect, useState, useCallback } from 'react';
import api from '../services/api';

// ── SVG icons per category ────────────────────────────────────────────────────
const ICONS = {
  governance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 21h18M6 21V10m12 11V10M3 10l9-7 9 7" />
    </svg>
  ),
  ai_consensus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  ),
  finance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 12v4M10 14h4" />
    </svg>
  ),
  esg: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M12 22V12M12 12C12 12 7 10 5 6c3 0 6 1 7 6zM12 12c0 0 5-2 7-6-3 0-6 1-7 6z" />
    </svg>
  ),
  energy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  supply_chain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </svg>
  ),
  identity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  data_oracle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  ),
  audit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
};

// ── Category config (UN-agency style) ─────────────────────────────────────────
const CATEGORY_META = {
  governance:    { label: 'Governance Council',    color: 'indigo',  bg: 'bg-indigo-50',   ring: 'ring-indigo-200',  text: 'text-indigo-700',  icon_color: 'text-indigo-500'  },
  ai_consensus:  { label: 'AI Expert Committee',   color: 'violet',  bg: 'bg-violet-50',   ring: 'ring-violet-200',  text: 'text-violet-700',  icon_color: 'text-violet-500'  },
  finance:       { label: 'Treasury & Finance',    color: 'amber',   bg: 'bg-amber-50',    ring: 'ring-amber-200',   text: 'text-amber-700',   icon_color: 'text-amber-500'   },
  esg:           { label: 'Environmental Agency',  color: 'emerald', bg: 'bg-emerald-50',  ring: 'ring-emerald-200', text: 'text-emerald-700', icon_color: 'text-emerald-500' },
  energy:        { label: 'Energy Authority',      color: 'yellow',  bg: 'bg-yellow-50',   ring: 'ring-yellow-200',  text: 'text-yellow-700',  icon_color: 'text-yellow-500'  },
  supply_chain:  { label: 'Audit & Transparency',  color: 'sky',     bg: 'bg-sky-50',      ring: 'ring-sky-200',     text: 'text-sky-700',     icon_color: 'text-sky-500'     },
  identity:      { label: 'Identity & Security',   color: 'rose',    bg: 'bg-rose-50',     ring: 'ring-rose-200',    text: 'text-rose-700',    icon_color: 'text-rose-500'    },
  data_oracle:   { label: 'Data Intelligence',     color: 'teal',    bg: 'bg-teal-50',     ring: 'ring-teal-200',    text: 'text-teal-700',    icon_color: 'text-teal-500'    },
  audit:         { label: 'Compliance Office',     color: 'slate',   bg: 'bg-slate-50',    ring: 'ring-slate-200',   text: 'text-slate-700',   icon_color: 'text-slate-400'   },
};

const STATUS_DOT = {
  online:   'bg-emerald-400',
  offline:  'bg-rose-400',
  degraded: 'bg-amber-400',
  pending:  'bg-slate-300 animate-pulse',
};

const STATUS_LABEL = {
  online:   { text: 'text-emerald-600', label: 'Online'   },
  offline:  { text: 'text-rose-600',   label: 'Offline'  },
  degraded: { text: 'text-amber-600',  label: 'Degraded' },
  pending:  { text: 'text-slate-400',  label: 'Pending'  },
};

// ── Node card ────────────────────────────────────────────────────────────────
function NodeCard({ node, onSelect }) {
  const meta  = CATEGORY_META[node.category] || CATEGORY_META.governance;
  const icon  = ICONS[node.category] || ICONS.governance;
  const sdot  = STATUS_DOT[node.status]   || STATUS_DOT.pending;
  const slbl  = STATUS_LABEL[node.status] || STATUS_LABEL.pending;
  const last  = node.last_seen
    ? new Date(node.last_seen).toLocaleTimeString('fi-FI', { hour: '2-digit', minute: '2-digit' })
    : '—';

  return (
    <button
      onClick={() => onSelect(node)}
      className={`group w-full text-left p-4 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-brand-400`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className={`w-10 h-10 rounded-lg ${meta.bg} flex items-center justify-center flex-shrink-0 ${meta.icon_color}`}>
          {icon}
        </div>
        <span className="flex items-center gap-1.5 mt-0.5">
          <span className={`inline-block w-2 h-2 rounded-full ${sdot}`} />
          <span className={`text-xs font-medium ${slbl.text}`}>{slbl.label}</span>
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-800 leading-snug group-hover:text-brand-700 transition-colors">
        {node.name}
      </p>

      {node.project_id && (
        <p className="mt-0.5 text-xs text-slate-400 font-mono">{node.project_id}</p>
      )}

      {node.description && (
        <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">{node.description}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ring-1 ${meta.bg} ${meta.ring} ${meta.text}`}>
          {meta.label}
        </span>
        <span className="text-xs text-slate-400">last seen {last}</span>
      </div>
    </button>
  );
}

// ── Node detail panel ─────────────────────────────────────────────────────────
function NodeDetail({ node, onClose }) {
  const [metrics, setMetrics] = useState([]);
  const meta = CATEGORY_META[node.category] || CATEGORY_META.governance;

  useEffect(() => {
    api.get(`/ecosystem/nodes/${node.id}/metrics?limit=10`)
      .then(r => setMetrics(r.data))
      .catch(() => {});
  }, [node.id]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
         onClick={onClose}>
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
           onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={`${meta.bg} px-6 py-5 border-b border-slate-100`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-white/70 flex items-center justify-center shadow-sm ${meta.icon_color}`}>
                {ICONS[node.category] || ICONS.governance}
              </div>
              <div>
                <p className="font-bold text-slate-800">{node.name}</p>
                <p className={`text-xs font-medium ${meta.text}`}>{meta.label}</p>
              </div>
            </div>
            <button onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-white/60 flex items-center justify-center text-slate-500 transition-colors">
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {node.description && (
            <p className="text-sm text-slate-600">{node.description}</p>
          )}

          <div className="grid grid-cols-2 gap-3 text-sm">
            {node.project_id && (
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Project ID</p>
                <p className="font-mono text-slate-700">{node.project_id}</p>
              </div>
            )}
            {node.endpoint_url && (
              <div>
                <p className="text-xs text-slate-400 mb-0.5">Endpoint</p>
                <p className="font-mono text-xs text-slate-600 truncate">{node.endpoint_url}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Status</p>
              <span className={`text-sm font-medium ${STATUS_LABEL[node.status]?.text || 'text-slate-500'}`}>
                {STATUS_LABEL[node.status]?.label || node.status}
              </span>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Registered</p>
              <p className="text-slate-700">{new Date(node.registered_at).toLocaleDateString('fi-FI')}</p>
            </div>
          </div>

          {/* Telemetry */}
          {metrics.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Recent Telemetry</p>
              <div className="space-y-1.5">
                {metrics.slice(0, 5).map(m => (
                  <div key={m.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">{m.key}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-slate-800">
                        {Number(m.value).toLocaleString()}
                        {m.unit ? <span className="text-slate-400 font-normal ml-1">{m.unit}</span> : null}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(m.recorded_at).toLocaleTimeString('fi-FI', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {metrics.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-2">No telemetry received yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Summary bar ───────────────────────────────────────────────────────────────
function SummaryBar({ summary }) {
  if (!summary) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {[
        { label: 'Total Nodes',    value: summary.total_nodes, color: 'text-slate-800' },
        { label: 'Online',         value: summary.online,      color: 'text-emerald-600' },
        { label: 'Pending',        value: summary.pending,     color: 'text-amber-600' },
        { label: 'Offline',        value: summary.offline,     color: 'text-rose-500' },
      ].map(s => (
        <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-center">
          <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

// ── Main Ecosystem component ──────────────────────────────────────────────────
export default function Ecosystem() {
  const [nodes, setNodes]     = useState([]);
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  const load = useCallback(() => {
    Promise.all([
      api.get('/ecosystem/nodes'),
      api.get('/ecosystem/summary'),
    ]).then(([nRes, sRes]) => {
      setNodes(nRes.data);
      setSummary(sRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const categories = ['all', ...Object.keys(CATEGORY_META)];
  const visible = filter === 'all' ? nodes : nodes.filter(n => n.category === filter);

  // Group by category for the UN-style layout
  const grouped = {};
  visible.forEach(n => {
    if (!grouped[n.category]) grouped[n.category] = [];
    grouped[n.category].push(n);
  });

  if (loading) return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Digital Governance Ecosystem</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Autonomous projects generated by{' '}
            <span className="font-semibold text-brand-700">SAMPO AI OS</span>
            {' '}— connected to the DAO governance hub
          </p>
        </div>
        <a href="http://localhost:8000/api/v1/docs#/ecosystem"
           target="_blank" rel="noreferrer"
           className="text-xs text-brand-600 hover:text-brand-700 font-medium underline underline-offset-2">
          API docs →
        </a>
      </div>

      {/* Summary */}
      <SummaryBar summary={summary} />

      {/* Category filter */}
      {nodes.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map(cat => {
            const meta = CATEGORY_META[cat];
            const active = filter === cat;
            return (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-brand-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}>
                {meta ? meta.label : 'All nodes'}
              </button>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
          <div className={`w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4 text-slate-400`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
              <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
            </svg>
          </div>
          <p className="font-semibold text-slate-700 mb-1">No nodes registered yet</p>
          <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
            Register the first satellite project to start building your Digital Governance Ecosystem.
          </p>
          <code className="block bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-600 font-mono text-left max-w-md mx-auto">
            {`POST /api/v1/ecosystem/nodes\n{\n  "name": "Renewable Energy Trading",\n  "project_id": "opp_eb9c10fda1",\n  "category": "energy",\n  "description": "AI-optimized energy trading"\n}`}
          </code>
        </div>
      )}

      {/* Node grid — grouped by category */}
      {Object.entries(grouped).map(([cat, catNodes]) => {
        const meta = CATEGORY_META[cat] || { label: cat, icon_color: 'text-slate-400' };
        const icon = ICONS[cat];
        return (
          <div key={cat} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              {icon && (
                <span className={`${meta.icon_color}`}>{icon}</span>
              )}
              <h3 className="text-sm font-semibold text-slate-700">{meta.label}</h3>
              <span className="text-xs text-slate-400">({catNodes.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {catNodes.map(node => (
                <NodeCard key={node.id} node={node} onSelect={setSelected} />
              ))}
            </div>
          </div>
        );
      })}

      {/* Detail modal */}
      {selected && <NodeDetail node={selected} onClose={() => setSelected(null)} />}

      {/* SAMPO footer */}
      <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
        <p className="text-xs text-slate-400">
          All projects generated autonomously by{' '}
          <span className="font-semibold text-slate-600">SAMPO AI OS</span>
        </p>
        <p className="text-xs text-slate-400 font-mono">
          {summary?.total_nodes ?? 0} nodes · {summary?.online ?? 0} online
        </p>
      </div>
    </div>
  );
}
