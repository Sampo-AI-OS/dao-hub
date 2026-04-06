// src/components/Dashboard.js
import React, { useEffect, useRef, useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ComposableMap, Geographies, Geography, Marker, Line as MapLine } from 'react-simple-maps';
import api from '../services/api';
import { useAuth } from '../App';
import Ecosystem from './Ecosystem';

const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/ws/metrics';
const TABS = ['Metrics', 'Vesting', 'Proposals', 'Ethics', 'Markets', 'Ecosystem', 'Supply Chain', 'Digital Twin'];

export default function Dashboard() {
  const [tab, setTab] = useState('Ecosystem');
  const [metrics, setMetrics] = useState([]);
  const [vesting, setVesting] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [ethicsEvals, setEthicsEvals] = useState([]);
  const [ethicsAudit, setEthicsAudit] = useState(null);
  const [consensusHistory, setConsensusHistory] = useState([]);
  const [goldMarket, setGoldMarket] = useState(null);
  const [goldRisk, setGoldRisk] = useState(null);
  const [goldHft, setGoldHft] = useState(null);
  const [goldPrices, setGoldPrices] = useState([]);
  const [goldIntel, setGoldIntel] = useState(null);
  const [energyLatest, setEnergyLatest] = useState(null);
  const [energyHistory, setEnergyHistory] = useState([]);
  const [instruments, setInstruments] = useState([]);
  const [esgDashboard, setEsgDashboard] = useState(null);
  const [georiskSummary, setGeoRiskSummary] = useState(null);
  const [georiskEvents, setGeoRiskEvents] = useState([]);
  const [georiskCountries, setGeoRiskCountries] = useState([]);
  const [georiskRoutes, setGeoRiskRoutes] = useState([]);
  const [georiskNews, setGeoRiskNews] = useState([]);
  const [scProducts, setScProducts] = useState([]);
  const [dtTwins, setDtTwins] = useState([]);
  const [dtAnomalies, setDtAnomalies] = useState([]);
  const [dtDashboard, setDtDashboard] = useState(null);
  const [dresGeothermal, setDresGeothermal] = useState(null);
  const [dresPredictions, setDresPredictions] = useState(null);
  const [dresDevices, setDresDevices] = useState([]);
  const [dresEnvironment, setDresEnvironment] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [evalStatus, setEvalStatus] = useState('');
  const wsRef = useRef(null);
  const { logout } = useAuth();

  // Initial data load
  useEffect(() => {
    const load = async () => {
      try {
        const [mRes, tRes, pRes, eRes, aRes, sRes, cRes, gmRes, grRes, ghRes, gpRes, giRes, emLatRes, emHistRes, instRes, esgRes, geoSumRes, geoEvtRes, geoCntRes, geoRtRes, geoNewsRes, scProdRes] = await Promise.all([
          api.get('/metrics?limit=50').catch(() => ({ data: [] })),
          api.get('/tokens').catch(() => ({ data: [] })),
          api.get('/proposals').catch(() => ({ data: [] })),
          api.get('/ethics/evaluations?limit=50').catch(() => ({ data: [] })),
          api.get('/ethics/audit').catch(() => ({ data: null })),
          api.get('/ecosystem/summary').catch(() => ({ data: null })),
          api.get('/ethics/consensus/history').catch(() => ({ data: [] })),
          api.get('/gold/market/latest').catch(() => ({ data: null })),
          api.get('/gold/risk/analysis').catch(() => ({ data: null })),
          api.get('/gold/hft/signals').catch(() => ({ data: null })),
          api.get('/gold/market/prices?limit=30').catch(() => ({ data: [] })),
          api.get('/gold/intelligence/metrics').catch(() => ({ data: null })),
          api.get('/markets/energy/latest').catch(() => ({ data: null })),
          api.get('/markets/energy/history').catch(() => ({ data: [] })),
          api.get('/markets/instruments').catch(() => ({ data: [] })),
          api.get('/markets/esg/dashboard').catch(() => ({ data: null })),
          api.get('/georisk/risk/summary').catch(() => ({ data: null })),

          api.get('/georisk/events/active').catch(() => ({ data: { value: [] } })),
          api.get('/georisk/risk/countries').catch(() => ({ data: { value: [] } })),
          api.get('/georisk/supply-chain/routes').catch(() => ({ data: { value: [] } })),
          api.get('/georisk/news').catch(() => ({ data: { value: [] } })),
          api.get('/supply-chain/products').catch(() => ({ data: [] })),
          api.get('/digital-twin/twins').catch(() => ({ data: [] })),
          api.get('/digital-twin/anomalies').catch(() => ({ data: [] })),
          api.get('/digital-twin/dashboard').catch(() => ({ data: null })),
          api.get('/digital-twin/dres/geothermal').catch(() => ({ data: null })),
          api.get('/digital-twin/dres/predictions').catch(() => ({ data: null })),
          api.get('/digital-twin/dres/devices').catch(() => ({ data: [] })),
        ]);
        setMetrics(mRes.data);
        setTokens(tRes.data);
        setProposals(pRes.data);
        setEthicsEvals(eRes.data);
        setEthicsAudit(aRes.data);
        setSummary(sRes.data);
        setConsensusHistory(Array.isArray(cRes.data) ? cRes.data : []);
        setGoldMarket(gmRes.data);
        setGoldRisk(grRes.data);
        setGoldHft(ghRes.data);
        setGoldPrices(Array.isArray(gpRes.data) ? gpRes.data : []);
        setGoldIntel(giRes.data);
        setEnergyLatest(emLatRes.data);
        setEnergyHistory(Array.isArray(emHistRes.data) ? emHistRes.data : []);
        setInstruments(Array.isArray(instRes.data) ? instRes.data : []);
        setEsgDashboard(esgRes.data);
        setGeoRiskSummary(geoSumRes.data);
        setGeoRiskEvents(Array.isArray(geoEvtRes.data?.value) ? geoEvtRes.data.value : Array.isArray(geoEvtRes.data) ? geoEvtRes.data : []);
        setGeoRiskCountries(Array.isArray(geoCntRes.data?.value) ? geoCntRes.data.value : Array.isArray(geoCntRes.data) ? geoCntRes.data : []);
        setGeoRiskRoutes(Array.isArray(geoRtRes.data?.value) ? geoRtRes.data.value : Array.isArray(geoRtRes.data) ? geoRtRes.data : []);
        setGeoRiskNews(Array.isArray(geoNewsRes.data?.value) ? geoNewsRes.data.value : Array.isArray(geoNewsRes.data) ? geoNewsRes.data : []);
        setScProducts(Array.isArray(scProdRes.data) ? scProdRes.data : []);
        const [dtTwinsRes, dtAnomaliesRes, dtDashRes, dresGeoRes, dresPredRes, dresDevRes, dresEnvRes] = await Promise.allSettled([
          api.get('/digital-twin/twins'),
          api.get('/digital-twin/anomalies'),
          api.get('/digital-twin/dashboard'),
          api.get('/digital-twin/dres/geothermal'),
          api.get('/digital-twin/dres/predictions'),
          api.get('/digital-twin/dres/devices'),
          api.get('/digital-twin/dres/environment'),
        ]);
        if (dtTwinsRes.status === 'fulfilled') setDtTwins(Array.isArray(dtTwinsRes.value.data) ? dtTwinsRes.value.data : []);
        if (dtAnomaliesRes.status === 'fulfilled') setDtAnomalies(Array.isArray(dtAnomaliesRes.value.data) ? dtAnomaliesRes.value.data : []);
        if (dtDashRes.status === 'fulfilled') setDtDashboard(dtDashRes.value.data);
        if (dresGeoRes.status === 'fulfilled') setDresGeothermal(dresGeoRes.value.data);
        if (dresPredRes.status === 'fulfilled') setDresPredictions(dresPredRes.value.data);
        if (dresDevRes.status === 'fulfilled') setDresDevices(Array.isArray(dresDevRes.value.data) ? dresDevRes.value.data : []);
        if (dresEnvRes.status === 'fulfilled') setDresEnvironment(dresEnvRes.value.data);
        if (tRes.data.length > 0) {
          setSelectedToken(tRes.data[0].id);
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to load data: ' + (err.response?.data?.detail || err.message));
        setLoading(false);
      }
    };
    load();
  }, []);

  // Fetch vesting when selected token changes
  useEffect(() => {
    if (!selectedToken) return;
    api.get(`/tokens/${selectedToken}/vesting`).then(r => setVesting(r.data)).catch(() => {});
  }, [selectedToken]);

  // WebSocket real-time metrics
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;
    ws.onmessage = (e) => {
      try {
        const update = JSON.parse(e.data);
        setMetrics(prev => [{ ...update, timestamp: new Date().toISOString() }, ...prev.slice(0, 49)]);
      } catch {}
    };
    ws.onerror = () => {};
    return () => ws.close();
  }, []);

  const handleEvaluate = async () => {
    try {
      setEvalStatus('Evaluating…');
      const res = await api.post('/evaluate');
      setEvalStatus(`Done — ${res.data.triggered?.length ?? 0} condition(s) triggered`);
    } catch (err) {
      setEvalStatus('Error: ' + (err.response?.data?.detail || err.message));
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center text-rose-600 text-sm">{error}</div>
  );

  // Prepare chart data
  const chartData = metrics.slice(0, 20).map(m => ({
    timestamp: new Date(m.timestamp).toLocaleTimeString(),
    [m.dimension]: parseFloat(m.value),
  }));

  const openProposals = proposals.filter(p => p.status === 'open').length;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Navigation header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 gap-4">

            {/* Brand */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
                </svg>
              </div>
              <span className="font-semibold text-slate-900 text-sm">DAO Governance</span>
            </div>

            {/* Tabs */}
            <nav className="flex items-center gap-1">
              {TABS.map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    tab === t
                      ? 'bg-brand-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </nav>

            {/* Sign out */}
            <button
              onClick={logout}
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors flex-shrink-0"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* ── Stat cards (hidden on Ecosystem tab) ── */}
      {tab !== 'Ecosystem' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'TVL',            value: summary?.tvl    ?? '—', sub: 'Total value locked',    border: 'border-blue-400'    },
              { label: 'STAKING',        value: summary?.staking ?? '—', sub: 'Staked tokens',        border: 'border-emerald-400' },
              { label: 'ACTIVE TOKENS',  value: tokens.length,           sub: 'Tracked assets',       border: 'border-amber-400'   },
              { label: 'OPEN PROPOSALS', value: openProposals,            sub: `of ${proposals.length} total`, border: 'border-rose-400' },
            ].map(s => (
              <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Tab content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

        {/* Metrics */}
        {tab === 'Metrics' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">Ecosystem Metrics (live)</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="timestamp" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="TVL" stroke="#3b82f6" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="Staking" stroke="#10b981" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="Liquidity" stroke="#f59e0b" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Vesting */}
        {tab === 'Vesting' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <h2 className="text-sm font-semibold text-slate-700">Vesting Executions</h2>
              <select
                className="border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
                value={selectedToken || ''}
                onChange={e => setSelectedToken(Number(e.target.value))}
              >
                {tokens.map(t => <option key={t.id} value={t.id}>{t.symbol}</option>)}
              </select>
              <button
                onClick={handleEvaluate}
                className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors"
              >
                Evaluate Conditions
              </button>
              {evalStatus && <span className="text-sm text-emerald-600">{evalStatus}</span>}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left pb-2 text-slate-500 font-medium">Date</th>
                  <th className="text-right pb-2 text-slate-500 font-medium">Amount</th>
                  <th className="text-right pb-2 text-slate-500 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {vesting.length === 0 ? (
                  <tr><td colSpan={3} className="text-slate-400 py-6 text-center">No executions yet</td></tr>
                ) : vesting.map(ex => (
                  <tr key={ex.id} className="border-b border-slate-50">
                    <td className="py-2.5 text-slate-700">{new Date(ex.executed_at).toLocaleString()}</td>
                    <td className="text-right py-2.5 text-slate-800 font-mono">{ex.amount}</td>
                    <td className="text-right py-2.5">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${ex.status === 'executed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                        {ex.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Proposals */}
        {tab === 'Proposals' && (
          <div className="space-y-3">
            {proposals.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">No proposals yet</div>
            ) : proposals.map(p => (
              <div key={p.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-800">{p.title}</h3>
                    {p.description && <p className="text-slate-500 text-sm mt-0.5">{p.description}</p>}
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
                    p.status === 'passed'   ? 'bg-emerald-50 text-emerald-700' :
                    p.status === 'rejected' ? 'bg-rose-50 text-rose-700' :
                    p.status === 'open'     ? 'bg-brand-50 text-brand-700' :
                    'bg-slate-100 text-slate-500'
                  }`}>{p.status}</span>
                </div>
                <div className="flex gap-4 mt-3 text-sm">
                  <span className="text-emerald-600">✓ {p.votes_for}</span>
                  <span className="text-rose-500">✗ {p.votes_against}</span>
                  <span className="text-slate-400">— {p.votes_abstain}</span>
                  <span className="text-slate-400">Quorum: {p.quorum_threshold}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Ethics Engine */}
        {tab === 'Ethics' && (
          <EthicsTab ethicsEvals={ethicsEvals} ethicsAudit={ethicsAudit} consensusHistory={consensusHistory} />
        )}

        {/* Markets — Kulta / Energia / Markkinat / ESG */}
        {tab === 'Markets' && (
          <MarketsTab
            market={goldMarket} risk={goldRisk} hft={goldHft} prices={goldPrices} intel={goldIntel}
            energyLatest={energyLatest} energyHistory={energyHistory}
            instruments={instruments} esgDashboard={esgDashboard}
          />
        )}

        {/* Ecosystem */}
        {tab === 'Ecosystem' && <Ecosystem />}

        {/* Supply Chain */}
        {tab === 'Supply Chain' && (
          <SupplyChainTab
            summary={georiskSummary}
            events={georiskEvents}
            countries={georiskCountries}
            routes={georiskRoutes}
            news={georiskNews}
            products={scProducts}
          />
        )}

        {/* Digital Twin */}
        {tab === 'Digital Twin' && (
          <DigitalTwinTab
            twins={dtTwins}
            anomalies={dtAnomalies}
            iotDashboard={dtDashboard}
            geothermal={dresGeothermal}
            predictions={dresPredictions}
            devices={dresDevices}
            environment={dresEnvironment}
          />
        )}

      </main>
    </div>
  );
}

// ── Ethics tab with expandable analysis panels ────────────────────────────────
function EthicsTab({ ethicsEvals, ethicsAudit, consensusHistory }) {
  const [expanded, setExpanded] = useState(null);
  const toggle = (id) => setExpanded(prev => prev === id ? null : id);

  return (
    <div className="space-y-4">

      {/* Summary cards */}
      {ethicsAudit && ethicsAudit.total_proposals > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Approved',   value: ethicsAudit.approved,                            color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
            { label: 'Review',     value: ethicsAudit.needs_review,                         color: 'text-amber-700',   bg: 'bg-amber-50',   border: 'border-amber-200'   },
            { label: 'Rejected',   value: ethicsAudit.rejected,                             color: 'text-rose-700',    bg: 'bg-rose-50',    border: 'border-rose-200'    },
            { label: 'Avg Ethics', value: ethicsAudit.avg_overall_ethics_score?.toFixed(3), color: 'text-brand-700',   bg: 'bg-brand-50',   border: 'border-brand-100'   },
            { label: 'Avg Gini',   value: ethicsAudit.avg_gini_coefficient?.toFixed(3),     color: 'text-slate-700',   bg: 'bg-slate-100',  border: 'border-slate-200'   },
          ].map(s => (
            <div key={s.label} className={`${s.bg} border ${s.border} rounded-xl p-3 text-center`}>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Ethics Engine Evaluations</h2>
          <p className="text-xs text-slate-400 mt-0.5">Multi-Agent AI Consensus — opp_f435a1744f (port 8006) · Klikkaa riviä nähdäksesi analyysi</p>
        </div>

        {ethicsEvals.length === 0 ? (
          <div className="px-5 py-10 text-center text-slate-400 text-sm">
            No evaluations yet — submit proposals to the Ethics Engine (Node #2, port 8006)
          </div>
        ) : (
          <div>
            {ethicsEvals.map(e => (
              <div key={e.id} className="border-b border-slate-100 last:border-0">

                {/* Summary row — clickable */}
                <button
                  onClick={() => toggle(e.id)}
                  className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-wrap">
                    {/* Expand chevron */}
                    <span className={`text-slate-400 transition-transform flex-shrink-0 ${expanded === e.id ? 'rotate-90' : ''}`}>▶</span>

                    {/* Name */}
                    <span className="font-semibold text-slate-800 flex-1 min-w-0 truncate">{e.proposal_name}</span>

                    {/* Verdict */}
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                      e.recommendation === 'approve' ? 'bg-emerald-100 text-emerald-700' :
                      e.recommendation === 'review'  ? 'bg-amber-100 text-amber-700' :
                                                       'bg-rose-100 text-rose-700'
                    }`}>
                      {e.recommendation === 'approve' ? '✓ APPROVE' :
                       e.recommendation === 'review'  ? '⚠ REVIEW' : '✗ REJECT'}
                    </span>

                    {/* Score pills */}
                    <div className="flex gap-3 text-xs font-mono flex-shrink-0">
                      <span className="text-slate-400">Ethics <span className={`font-semibold ${e.overall_ethics_score >= 0.75 ? 'text-emerald-600' : e.overall_ethics_score >= 0.50 ? 'text-amber-600' : 'text-rose-600'}`}>{e.overall_ethics_score?.toFixed(3)}</span></span>
                      <span className="text-slate-400">Gini <span className={`font-semibold ${e.gini_coefficient <= 0.20 ? 'text-emerald-600' : e.gini_coefficient <= 0.40 ? 'text-amber-600' : 'text-rose-600'}`}>{e.gini_coefficient?.toFixed(3)}</span></span>
                      {e.bias_flags?.length > 0 && <span className="text-amber-600 font-semibold">⚠ {e.bias_flags.length} bias</span>}
                    </div>
                  </div>
                </button>

                {/* Expanded analysis panel */}
                {expanded === e.id && (
                  <div className="px-5 pb-5 pt-1 bg-slate-50 border-t border-slate-100 space-y-5">

                    {/* Description */}
                    {e.description && (
                      <p className="text-sm text-slate-600 italic">"{e.description}"</p>
                    )}

                    {/* Score breakdown */}
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Pisteiden erittely</p>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: 'Tasa-arvoisuus (Gini)', value: e.reasoning?.gini_score_component, max: 1, desc: `Gini-kerroin ${e.gini_coefficient?.toFixed(3)} — raja ≤0.40` },
                          { label: 'Yleinen hyöty',         value: e.reasoning?.coverage_score_component, max: 1, desc: `${(e.public_benefit_score*100).toFixed(0)}% väestöstä hyötyy — raja ≥50%` },
                          { label: 'Todisteiden laatu',     value: e.reasoning?.evidence_score_component, max: 1, desc: `Pisteytys ${e.evidence_quality_score?.toFixed(3)} — raja ≥0.60` },
                        ].map(s => (
                          <div key={s.label} className="bg-white rounded-lg border border-slate-200 p-3">
                            <div className="flex justify-between items-center mb-1.5">
                              <span className="text-xs text-slate-500">{s.label}</span>
                              <span className={`text-sm font-bold ${s.value >= 0.75 ? 'text-emerald-600' : s.value >= 0.40 ? 'text-amber-600' : 'text-rose-600'}`}>{s.value?.toFixed(3)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5">
                              <div
                                className={`h-1.5 rounded-full ${s.value >= 0.75 ? 'bg-emerald-500' : s.value >= 0.40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                                style={{ width: `${Math.min(100, (s.value || 0) * 100)}%` }}
                              />
                            </div>
                            <p className="text-xs text-slate-400 mt-1.5">{s.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Beneficiary distribution */}
                    {e.beneficiary_distribution?.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Hyödyn jakautuminen väestöryhmien kesken</p>
                        <div className="bg-white rounded-lg border border-slate-200 p-3">
                          {/* Named horizontal bar list — uses beneficiary_breakdown when available */}
                          {e.reasoning?.beneficiary_breakdown?.length > 0 ? (
                            <div className="space-y-2">
                              {e.reasoning.beneficiary_breakdown.map((seg, i) => {
                                const pct = Math.round(seg.share * 100);
                                const over = seg.share > 0.40;
                                return (
                                  <div key={i} className="flex items-center gap-2">
                                    {/* % label */}
                                    <span className={`text-xs font-mono font-semibold w-8 text-right flex-shrink-0 ${over ? 'text-rose-600' : 'text-slate-600'}`}>
                                      {pct}%
                                    </span>
                                    {/* bar */}
                                    <div className="flex-shrink-0 w-32 bg-slate-100 rounded-full h-2.5">
                                      <div
                                        className={`h-2.5 rounded-full ${over ? 'bg-rose-400' : seg.share > 0.30 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                                        style={{ width: `${Math.min(100, pct)}%` }}
                                      />
                                    </div>
                                    {/* label + over-limit badge */}
                                    <span className="text-xs text-slate-700 flex-1 min-w-0 truncate" title={seg.label}>
                                      {seg.label}
                                    </span>
                                    {over && (
                                      <span className="flex-shrink-0 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-full px-1.5 py-0.5">⚠ &gt;40%</span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            /* fallback: anonymous bar chart when no labels available */
                            <div className="flex items-end gap-1 h-14">
                              {e.beneficiary_distribution.map((v, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                  <span className="text-xs text-slate-500">{(v * 100).toFixed(0)}%</span>
                                  <div
                                    className={`w-full rounded-t ${v > 0.50 ? 'bg-rose-400' : v > 0.30 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                                    style={{ height: `${Math.max(4, v * 40)}px` }}
                                  />
                                  <span className="text-xs text-slate-400">G{i + 1}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          <p className="text-xs text-slate-400 mt-2">Rawlsian raja: yksikään ryhmä ei saa saada {'>'}40% hyödyistä</p>
                        </div>
                      </div>
                    )}

                    {/* Evidence claims */}
                    {e.reasoning?.evidence_detail?.breakdown?.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Todistelähdeanalyysi</p>
                        <div className="space-y-2">
                          {e.reasoning.evidence_detail.breakdown.map((c, i) => (
                            <div key={i} className={`bg-white rounded-lg border p-3 ${c.meets_threshold ? 'border-emerald-200' : 'border-rose-200'}`}>
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-sm text-slate-700 flex-1">"{c.claim}"</p>
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${c.meets_threshold ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                  {c.meets_threshold ? '✓ Hyväksytty' : '✗ Heikko'}
                                </span>
                              </div>
                              <div className="flex gap-4 mt-2 text-xs text-slate-500">
                                <span>Otoskoko: <span className="font-medium text-slate-700">{c.sample_size?.toLocaleString('fi-FI')}</span></span>
                                <span>Luottamus: <span className="font-medium text-slate-700">{(c.confidence * 100).toFixed(0)}%</span></span>
                                <span className={c.peer_reviewed ? 'text-emerald-600 font-medium' : 'text-amber-600 font-medium'}>
                                  {c.peer_reviewed ? '✓ Vertaisarvioitu' : '⚠ Ei vertaisarvioitu'}
                                </span>
                                <span>Pisteytys: <span className="font-medium text-slate-700 font-mono">{c.score?.toFixed(3)}</span></span>
                              </div>
                              {/* Source from original evidence_claims */}
                              {e.evidence_claims?.[i]?.source && (
                                <p className="text-xs text-slate-400 mt-1">Lähde: {e.evidence_claims[i].source}</p>
                              )}
                            </div>
                          ))}
                          {e.reasoning.evidence_detail.warning && (
                            <p className="text-xs text-amber-600 flex items-center gap-1">⚠ {e.reasoning.evidence_detail.warning}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Rejection triggers */}
                    {e.reasoning?.rejection_triggers?.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Hylkäysperusteet</p>
                        <div className="space-y-1.5">
                          {e.reasoning.rejection_triggers.map((t, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                              <span className="flex-shrink-0 mt-0.5">✗</span>
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bias flags */}
                    {e.bias_flags?.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Havaitut kognitiiviset vääristymät</p>
                        <div className="space-y-1.5">
                          {e.bias_flags.map((b, i) => (
                            <div key={i} className={`flex items-start gap-2 text-sm rounded-lg px-3 py-2 border ${b.severity === 'high' ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-amber-50 border-amber-200 text-amber-700'}`}>
                              <span className="flex-shrink-0 mt-0.5">⚠</span>
                              <div>
                                <span className="font-semibold">{b.bias_type}</span>
                                {b.description && <p className="text-xs mt-0.5 opacity-80">{b.description}</p>}
                              </div>
                              <span className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${b.severity === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                                {b.severity}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Fairness model */}
                    {e.reasoning?.fairness_model && (
                      <div className="bg-brand-50 border border-brand-100 rounded-lg px-3 py-2.5 text-xs text-brand-700">
                        <span className="font-semibold">Oikeudenmukaisuusmalli: </span>{e.reasoning.fairness_model}
                      </div>
                    )}

                    {/* Applied agent values */}
                    {e.reasoning?.agent_values_applied?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        <span className="text-xs text-slate-400">Sovelletut arvot:</span>
                        {e.reasoning.agent_values_applied.map(v => (
                          <span key={v} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{v}</span>
                        ))}
                      </div>
                    )}

                    {/* Consensus audit trail */}
                    {consensusHistory?.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Konsensushistoria — äänestystulokset (auditointipolku)</p>
                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="text-left px-3 py-2 text-slate-500 font-medium">#</th>
                                <th className="text-left px-3 py-2 text-slate-500 font-medium">Algoritmi</th>
                                <th className="text-right px-3 py-2 text-slate-500 font-medium">Konsensusarvo</th>
                                <th className="text-right px-3 py-2 text-slate-500 font-medium">Iteraatiot</th>
                                <th className="text-right px-3 py-2 text-slate-500 font-medium">Virhe</th>
                                <th className="text-right px-3 py-2 text-slate-500 font-medium">Konvergoitui</th>
                                <th className="text-right px-3 py-2 text-slate-500 font-medium">Aika</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[...consensusHistory].sort((a, b) => a.round_number - b.round_number).map(r => (
                                <tr key={r.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                                  <td className="px-3 py-2 font-mono text-slate-500">{r.round_number}</td>
                                  <td className="px-3 py-2">
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                                      r.algorithm === 'belief_propagation' ? 'bg-blue-50 text-blue-700' :
                                      r.algorithm === 'raft'               ? 'bg-amber-50 text-amber-700' :
                                                                             'bg-purple-50 text-purple-700'
                                    }`}>
                                      {r.algorithm === 'belief_propagation' ? 'Belief Prop.' :
                                       r.algorithm === 'raft'               ? 'RAFT' : 'Byzantine FT'}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 text-right font-mono font-semibold text-slate-800">{r.final_consensus?.toFixed(4)}</td>
                                  <td className="px-3 py-2 text-right text-slate-600">{r.iterations}</td>
                                  <td className="px-3 py-2 text-right font-mono text-slate-500">{r.consensus_error?.toFixed(4)}</td>
                                  <td className="px-3 py-2 text-right">
                                    <span className={`font-semibold ${r.converged === 'true' || r.converged === true ? 'text-emerald-600' : 'text-rose-600'}`}>
                                      {r.converged === 'true' || r.converged === true ? '✓' : '✗'}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 text-right text-slate-400">{new Date(r.started_at).toLocaleTimeString('fi-FI')}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs text-slate-400">{consensusHistory.length} kierrosta · {consensusHistory.filter(r => r.converged === 'true' || r.converged === true).length} konvergoitui</span>
                            <span className="text-xs text-slate-500">
                              Mediaani: <span className="font-mono font-semibold text-slate-700">
                                {(() => {
                                  const vals = [...consensusHistory].map(r => r.final_consensus).sort((a, b) => a - b);
                                  const mid = Math.floor(vals.length / 2);
                                  return vals.length % 2 === 0
                                    ? ((vals[mid - 1] + vals[mid]) / 2).toFixed(4)
                                    : vals[mid]?.toFixed(4);
                                })()}
                              </span>
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-400 mt-1.5">Konsensus {'>'}0.5 = enemmistön tuki · Arvo kertoo agenttien yhteistä uskomusta ehdotusten kannatuksesta</p>
                      </div>
                    )}

                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Markets hub tab (Kulta | Energia | Markkinat | ESG) ───────────────────────
function MarketsTab({ market, risk, hft, prices, intel, energyLatest, energyHistory, instruments, esgDashboard }) {
  const [sub, setSub] = useState('kulta');
  const SUB_TABS = [
    { id: 'kulta',     label: 'Kulta',      node: 'opp_f863531d90 · 8005' },
    { id: 'energia',   label: 'Energia',    node: 'opp_eb9c10fda1 · 8001' },
    { id: 'markkinat', label: 'Markkinat',  node: 'opp_185f7e93c0 · 8002' },
    { id: 'esg',       label: 'ESG',        node: 'opp_6e413bb7f7 · 8007' },
  ];
  const active = SUB_TABS.find(t => t.id === sub);

  return (
    <div className="space-y-4">
      {/* Sub-navigation bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1">
            {SUB_TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setSub(t.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  sub === t.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {active && (
            <span className="text-xs text-slate-400 font-mono">{active.node}</span>
          )}
        </div>
      </div>

      {sub === 'kulta'     && <GoldContent market={market} risk={risk} hft={hft} prices={prices} intel={intel} />}
      {sub === 'energia'   && <EnergyContent latest={energyLatest} history={energyHistory} />}
      {sub === 'markkinat' && <InstrumentsContent instruments={instruments} />}
      {sub === 'esg'       && <ESGContent esg={esgDashboard} />}
    </div>
  );
}

// ── Gold sub-tab (previously GoldTab) ────────────────────────────────────────
function GoldContent({ market, risk, hft, prices, intel }) {
  const [forecast, setForecast] = useState(null);
  const [hftHistory, setHftHistory] = useState([]);
  const [forecastLoading, setForecastLoading] = useState(false);
  const [hftLoading, setHftLoading] = useState(false);

  const priceChartData = prices.slice().reverse().map(p => ({
    date: new Date(p.timestamp).toLocaleDateString('fi-FI', { month: 'short', day: 'numeric' }),
    price: parseFloat(p.price),
  }));

  const signalColor = hft?.signal_type === 'BUY' ? 'text-emerald-700' :
                      hft?.signal_type === 'SELL' ? 'text-rose-700' : 'text-amber-700';
  const signalBg = hft?.signal_type === 'BUY' ? 'bg-emerald-50 border-emerald-200' :
                   hft?.signal_type === 'SELL' ? 'bg-rose-50 border-rose-200' : 'bg-amber-50 border-amber-200';

  const runForecast = async () => {
    setForecastLoading(true);
    try {
      const res = await api.post('/gold/market/forecast', {});
      setForecast(res.data);
    } catch (e) {}
    setForecastLoading(false);
  };

  const loadHftHistory = async () => {
    setHftLoading(true);
    try {
      const res = await api.get('/gold/hft/signals/history');
      setHftHistory(Array.isArray(res.data) ? res.data : []);
    } catch (e) {}
    setHftLoading(false);
  };

  const forecastChartData = forecast
    ? forecast.forecast_prices.map((p, i) => ({
        day: `+${i}pv`,
        ennuste: parseFloat(p.toFixed(2)),
        ylaraja: parseFloat((forecast.confidence_upper[i] || p).toFixed(2)),
        alaraja: parseFloat((forecast.confidence_lower[i] || p).toFixed(2)),
      }))
    : [];

  return (
    <div className="space-y-4">

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Kullan hinta', value: market ? `$${market.current_price?.toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '\u2014', sub: 'USD/troy oz', border: 'border-amber-400' },
          { label: '24h muutos', value: market ? `${market.change_pct_24h >= 0 ? '+' : ''}${market.change_pct_24h?.toFixed(2)}%` : '\u2014', sub: `$${market?.change_24h?.toFixed(2) ?? '\u2014'}`, border: market?.change_pct_24h >= 0 ? 'border-emerald-400' : 'border-rose-400' },
          { label: 'Riski', value: risk?.risk_level ?? '\u2014', sub: `Pisteet: ${risk?.risk_score?.toFixed(2) ?? '\u2014'}`, border: 'border-blue-400' },
          { label: 'HFT-signaali', value: hft?.signal_type ?? '\u2014', sub: `Luottamus: ${((hft?.confidence ?? 0) * 100).toFixed(0)}%`, border: hft?.signal_type === 'BUY' ? 'border-emerald-400' : hft?.signal_type === 'SELL' ? 'border-rose-400' : 'border-amber-400' },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Price chart + HFT current signal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-800">Hintahistoria \u2014 viimeiset 30 p\u00e4iv\u00e4\u00e4</h2>
            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${market?.trend === 'bullish' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
              {market?.trend === 'bullish' ? '\u2191 Bullish' : '\u2193 Bearish'}
            </span>
          </div>
          {priceChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={priceChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 10 }} interval={4} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} domain={['auto', 'auto']} tickFormatter={v => `$${v.toLocaleString()}`} width={70} />
                <Tooltip formatter={v => [`$${Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 })}`, 'Hinta']} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="price" stroke="#f59e0b" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-400 text-sm">Ei hintadataa</div>
          )}
        </div>
        <div className={`bg-white rounded-xl border shadow-sm p-5 ${signalBg}`}>
          <h2 className="text-sm font-semibold text-slate-800 mb-3">HFT-signaali</h2>
          {hft ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${signalColor}`}>{hft.signal_type}</span>
                <span className="text-xs text-slate-500">{hft.timeframe}</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-slate-500">Sis\u00e4\u00e4ntulohinta</span><span className="font-mono font-semibold text-slate-800">${hft.entry_price?.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Tavoitehinta</span><span className="font-mono text-emerald-700">${hft.target_price?.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Stop-loss</span><span className="font-mono text-rose-700">${hft.stop_loss?.toFixed(2)}</span></div>
              </div>
              <div className="border-t border-slate-200 pt-3 space-y-1.5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Indikaattorit</p>
                {hft.rationale && Object.entries(hft.rationale).map(([k, v]) => (
                  <div key={k} className="text-xs">
                    <span className="font-semibold text-slate-600 uppercase">{k}: </span>
                    <span className="text-slate-700">{String(v).replace(/\u00e2/g, '\u2192')}</span>
                  </div>
                ))}
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5">
                <div className={`h-1.5 rounded-full ${hft.confidence >= 0.7 ? 'bg-emerald-500' : hft.confidence >= 0.5 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${(hft.confidence || 0) * 100}%` }} />
              </div>
              <p className="text-xs text-slate-400">Luottamus: {((hft.confidence || 0) * 100).toFixed(0)}%</p>
            </div>
          ) : (<p className="text-slate-400 text-sm">Ei signaalia</p>)}
        </div>
      </div>

      {/* Monte Carlo forecast — interactive */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Monte Carlo -hintaennuste (30 pv)</h2>
            <p className="text-xs text-slate-400 mt-0.5">Luottamusv\u00e4li 95% \u2014 generoidaan solmulta reaaliajassa</p>
          </div>
          <button
            onClick={runForecast}
            disabled={forecastLoading}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {forecastLoading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '\uD83D\uDCCA'}
            {forecastLoading ? 'Lasketaan\u2026' : 'Laske ennuste'}
          </button>
        </div>
        {forecast ? (
          <>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                <p className="text-xs text-slate-500">Nykyinen hinta</p>
                <p className="text-lg font-bold text-slate-900">${forecast.current_price?.toFixed(2)}</p>
              </div>
              <div className={`rounded-lg p-3 border ${forecast.expected_return_pct >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                <p className="text-xs text-slate-500">Odotettu tuotto</p>
                <p className={`text-lg font-bold ${forecast.expected_return_pct >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>{forecast.expected_return_pct >= 0 ? '+' : ''}{forecast.expected_return_pct?.toFixed(2)}%</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                <p className="text-xs text-slate-500">Volatiliteetti / v</p>
                <p className="text-lg font-bold text-amber-700">{forecast.volatility_annual?.toFixed(2)}%</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={forecastChartData}>
                <defs>
                  <linearGradient id="forecastBand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 10 }} interval={4} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} domain={['auto', 'auto']} tickFormatter={v => `$${v.toLocaleString()}`} width={70} />
                <Tooltip formatter={(v, name) => [`$${Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 })}`, name === 'ennuste' ? 'Ennuste' : name === 'ylaraja' ? '95% yl\u00e4raja' : '95% alaraja']} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="ylaraja" name="ylaraja" stroke="#fbbf24" strokeDasharray="4 2" strokeWidth={1} fill="url(#forecastBand)" fillOpacity={1} />
                <Area type="monotone" dataKey="alaraja" name="alaraja" stroke="#fbbf24" strokeDasharray="4 2" strokeWidth={1} fill="#fff" fillOpacity={1} />
                <Line type="monotone" dataKey="ennuste" name="ennuste" stroke="#f59e0b" strokeWidth={2.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </>
        ) : (
          !forecastLoading && (
            <div className="h-32 flex items-center justify-center text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-xl">
              Paina &quot;Laske ennuste&quot; k\u00e4ynnist\u00e4\u00e4ksesi Monte Carlo -simulaation
            </div>
          )
        )}
      </div>

      {/* HFT signal history — interactive */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">HFT-signaalien historia</h2>
            <p className="text-xs text-slate-400 mt-0.5">{hftHistory.length > 0 ? `${hftHistory.length} signaalia` : 'Ei ladattu'}</p>
          </div>
          <button
            onClick={loadHftHistory}
            disabled={hftLoading}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {hftLoading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '\u26A1'}
            {hftLoading ? 'Ladataan\u2026' : 'N\u00e4yt\u00e4 historia'}
          </button>
        </div>
        {hftHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-2.5 text-slate-500 font-medium">Signaali</th>
                  <th className="text-right px-4 py-2.5 text-slate-500 font-medium">Sis\u00e4\u00e4ntulo</th>
                  <th className="text-right px-4 py-2.5 text-slate-500 font-medium">Tavoite</th>
                  <th className="text-right px-4 py-2.5 text-slate-500 font-medium">Stop-loss</th>
                  <th className="text-right px-4 py-2.5 text-slate-500 font-medium">Luottamus</th>
                  <th className="text-right px-4 py-2.5 text-slate-500 font-medium">Aika</th>
                </tr>
              </thead>
              <tbody>
                {hftHistory.map(s => (
                  <tr key={s.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="px-4 py-2.5">
                      <span className={`px-2 py-0.5 rounded font-semibold ${s.signal_type === 'BUY' ? 'bg-emerald-100 text-emerald-700' : s.signal_type === 'SELL' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                        {s.signal_type}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-700">${s.entry_price?.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-emerald-700">${s.target_price?.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-rose-700">${s.stop_loss?.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-12 bg-slate-200 rounded-full h-1">
                          <div className={`h-1 rounded-full ${s.confidence >= 0.7 ? 'bg-emerald-500' : s.confidence >= 0.5 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${(s.confidence || 0) * 100}%` }} />
                        </div>
                        <span className="text-slate-600">{((s.confidence || 0) * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right text-slate-400">{new Date(s.created_at).toLocaleString('fi-FI', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !hftLoading && (
            <div className="px-5 py-8 text-center text-slate-400 text-sm">
              Paina &quot;N\u00e4yt\u00e4 historia&quot; n\u00e4hd\u00e4ksesi aiemmat HFT-signaalit
            </div>
          )
        )}
      </div>

      {/* Risk + intel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Riskianalyysi</h2>
          {risk ? (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'VaR 95%', value: `$${risk.var_95?.toFixed(2)}`, color: 'text-rose-700' },
                { label: 'VaR 99%', value: `$${risk.var_99?.toFixed(2)}`, color: 'text-rose-700' },
                { label: 'CVaR 95%', value: `$${risk.cvar_95?.toFixed(2)}`, color: 'text-rose-700' },
                { label: 'Sharpe-luku', value: risk.sharpe_ratio?.toFixed(3), color: risk.sharpe_ratio >= 0 ? 'text-emerald-700' : 'text-rose-700' },
                { label: 'Max drawdown', value: `${risk.max_drawdown?.toFixed(2)}%`, color: 'text-rose-700' },
                { label: 'Volatiliteetti / v', value: `${risk.volatility_annual?.toFixed(2)}%`, color: 'text-amber-700' },
              ].map(r => (
                <div key={r.label} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                  <p className="text-xs text-slate-500">{r.label}</p>
                  <p className={`text-lg font-bold ${r.color} mt-0.5`}>{r.value}</p>
                </div>
              ))}
            </div>
          ) : (<p className="text-slate-400 text-sm">Ei riskidataa</p>)}
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">\u00c4lykkysmittarit</h2>
          {intel ? (
            <div className="space-y-3">
              {[
                { label: 'Hintarekisterit', value: intel.price_records },
                { label: 'Kauppasignaalit', value: intel.trade_signals },
                { label: 'Portfoliot', value: intel.portfolios },
                { label: 'Aktiiviset strategiat', value: intel.active_strategies },
                { label: 'Avg signaalin luottamus', value: `${((intel.avg_signal_confidence || 0) * 100).toFixed(0)}%` },
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <span className="text-sm text-slate-600">{m.label}</span>
                  <span className="text-sm font-bold text-slate-800">{m.value}</span>
                </div>
              ))}
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700 mt-2">
                <span className="font-semibold">Node:</span> opp_f863531d90 \u00b7 port 8005 \u00b7 Gold Market Intelligence
              </div>
            </div>
          ) : (<p className="text-slate-400 text-sm">Ei mittaridataa</p>)}
        </div>
      </div>
    </div>
  );
}

// ── Energia sub-tab ───────────────────────────────────────────────────────────
function EnergyContent({ latest, history }) {
  const [optimizeResult, setOptimizeResult] = useState(null);
  const [optimizing, setOptimizing] = useState(false);
  const [energyType, setEnergyType] = useState('wind');

  const runOptimize = async () => {
    setOptimizing(true);
    try {
      const res = await api.post('/markets/energy/optimize', { energy_type: energyType, quantity_mwh: 100 });
      setOptimizeResult(res.data);
    } catch (e) {}
    setOptimizing(false);
  };

  const chartData = [...history].reverse().map(h => ({
    time: new Date(h.timestamp).toLocaleString('fi-FI', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    spot: parseFloat(h.spot_price),
    wind: parseFloat(h.wind_generation),
    solar: parseFloat(h.solar_generation),
  }));

  return (
    <div className="space-y-4">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Spot-hinta',        value: latest ? `€${latest.spot_price?.toFixed(2)}/MWh` : '—',  sub: 'Sähkön markkinahinta',   border: 'border-sky-400'     },
          { label: 'Tuulivoima',        value: latest ? `${latest.wind_generation?.toFixed(1)} MW` : '—', sub: 'Tuotanto nyt',           border: 'border-cyan-400'    },
          { label: 'Aurinkovoima',      value: latest ? `${latest.solar_generation?.toFixed(1)} MW` : '—', sub: 'Tuotanto nyt',         border: 'border-amber-400'   },
          { label: 'CO₂-intensiteetti', value: latest ? `${latest.carbon_intensity?.toFixed(1)} g/kWh` : '—', sub: 'Hiili-intensiteetti', border: latest?.carbon_intensity < 200 ? 'border-emerald-400' : 'border-rose-400' },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Chart + demand */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Hintahistoria &amp; tuotanto</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#94a3b8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="spot" name="Spot €/MWh" stroke="#0ea5e9" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="wind" name="Tuuli MW" stroke="#06b6d4" dot={false} strokeWidth={2} />
                <Line type="monotone" dataKey="solar" name="Aurinko MW" stroke="#f59e0b" dot={false} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-400 text-sm">Ei historiadataa</div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Viimeisin tila</h2>
          {latest ? (
            <div className="space-y-3">
              {[
                { label: 'Kysyntä',            value: `${latest.demand?.toFixed(1)} MW`,          color: 'text-slate-800' },
                { label: 'Spot-hinta',         value: `€${latest.spot_price?.toFixed(2)}/MWh`,    color: 'text-sky-700' },
                { label: 'Tuulivoima',         value: `${latest.wind_generation?.toFixed(1)} MW`, color: 'text-cyan-700' },
                { label: 'Aurinkovoima',       value: `${latest.solar_generation?.toFixed(1)} MW`, color: 'text-amber-700' },
                { label: 'CO₂-intensiteetti',  value: `${latest.carbon_intensity?.toFixed(1)} g/kWh`, color: latest.carbon_intensity < 200 ? 'text-emerald-700' : 'text-rose-700' },
              ].map(r => (
                <div key={r.label} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                  <span className="text-xs text-slate-500">{r.label}</span>
                  <span className={`text-sm font-semibold ${r.color}`}>{r.value}</span>
                </div>
              ))}
              {/* Optimize button */}
              <div className="border-t border-slate-100 pt-3 mt-1 space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Reititysoptimointi</p>
                <div className="flex gap-2">
                  <select
                    value={energyType}
                    onChange={e => setEnergyType(e.target.value)}
                    className="flex-1 text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    <option value="wind">Tuulivoima</option>
                    <option value="solar">Aurinkovoima</option>
                    <option value="hydro">Vesivoima</option>
                  </select>
                  <button
                    onClick={runOptimize}
                    disabled={optimizing}
                    className="flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    {optimizing ? <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '⚡'}
                    {optimizing ? 'Optimoidaan…' : 'Optimoi'}
                  </button>
                </div>
                {optimizeResult && (
                  <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between"><span className="text-slate-500">Suositeltu hinta</span><span className="font-mono font-bold text-sky-700">€{optimizeResult.recommended_price?.toFixed(2)}/MWh</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Arvioitu kokonaissumma</span><span className="font-mono font-semibold text-slate-700">€{optimizeResult.estimated_total?.toLocaleString('fi-FI', { maximumFractionDigits: 0 })}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Luottamus</span><span className="font-semibold text-emerald-700">{((optimizeResult.confidence || 0) * 100).toFixed(0)}%</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Strategia</span><span className="font-medium text-slate-700 text-right">{optimizeResult.routing_strategy?.replace(/_/g, ' ')}</span></div>
                  </div>
                )}
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-lg px-3 py-2 text-xs text-sky-700 mt-2">
                <span className="font-semibold">Node:</span> opp_eb9c10fda1 · port 8001 · Renewable Energy Trading
              </div>
            </div>
          ) : (
            <p className="text-slate-400 text-sm">Ei dataa</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Markkinat sub-tab ─────────────────────────────────────────────────────────
function InstrumentsContent({ instruments }) {
  const sectorColors = {
    Technology: 'bg-blue-50 text-blue-700',
    Energy: 'bg-amber-50 text-amber-700',
    Mining: 'bg-stone-100 text-stone-700',
    Banking: 'bg-emerald-50 text-emerald-700',
    'E-Commerce': 'bg-purple-50 text-purple-700',
    Conglomerate: 'bg-slate-100 text-slate-700',
  };

  const totalCap = instruments.reduce((s, i) => s + (i.market_cap || 0), 0);

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Instrumentit',    value: instruments.length,                                 sub: 'Seuratut arvopaperit',   border: 'border-purple-400' },
          { label: 'Sektorit',        value: [...new Set(instruments.map(i => i.sector))].length, sub: 'Ainutlaatuiset sektorit', border: 'border-blue-400'   },
          { label: 'Markkina-arvo yht', value: totalCap >= 1e12 ? `$${(totalCap / 1e12).toFixed(1)}T` : `$${(totalCap / 1e9).toFixed(0)}B`, sub: 'Yhdistetty markkinakapitalisaatio', border: 'border-emerald-400' },
          { label: 'Valuutta',        value: 'USD',                                              sub: 'Kaikki hinnat',           border: 'border-amber-400'  },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Instruments table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Nousevien markkinoiden instrumentit</h2>
          <p className="text-xs text-slate-400 mt-0.5">opp_185f7e93c0 · port 8002 · Emerging Market Analytics</p>
        </div>
        {instruments.length === 0 ? (
          <div className="px-5 py-10 text-center text-slate-400 text-sm">Ei instrumentteja</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-5 py-2.5 text-slate-500 font-medium">Symboli</th>
                <th className="text-left px-5 py-2.5 text-slate-500 font-medium">Nimi</th>
                <th className="text-left px-5 py-2.5 text-slate-500 font-medium">Sektori</th>
                <th className="text-right px-5 py-2.5 text-slate-500 font-medium">Viimeisin hinta</th>
                <th className="text-right px-5 py-2.5 text-slate-500 font-medium">Markkina-arvo</th>
              </tr>
            </thead>
            <tbody>
              {[...instruments].sort((a, b) => b.market_cap - a.market_cap).map(i => (
                <tr key={i.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-5 py-3 font-mono font-bold text-slate-900">{i.symbol}</td>
                  <td className="px-5 py-3 text-slate-700">{i.name}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sectorColors[i.sector] || 'bg-slate-100 text-slate-600'}`}>
                      {i.sector}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right font-mono font-semibold text-slate-800">
                    ${i.last_price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-5 py-3 text-right text-slate-600">
                    {i.market_cap >= 1e12
                      ? `$${(i.market_cap / 1e12).toFixed(2)}T`
                      : `$${(i.market_cap / 1e9).toFixed(0)}B`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ── ESG sub-tab ───────────────────────────────────────────────────────────────
function ESGContent({ esg }) {
  if (!esg) return <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400 text-sm">Ladataan ESG-dataa…</div>;

  const ratingColor = r =>
    r === 'Good'      ? 'bg-emerald-100 text-emerald-700' :
    r === 'Fair'      ? 'bg-amber-100 text-amber-700' :
    r === 'Poor'      ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600';

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Kaivokset',         value: esg.total_sites,                        sub: 'Seuratut kohteet',         border: 'border-stone-400'   },
          { label: 'Keskim. ESG-pisteet', value: esg.average_esg_score?.toFixed(1),    sub: '100 = täydellinen',        border: 'border-emerald-400' },
          { label: 'Aktiiviset hälytykset', value: esg.sites?.reduce((s, x) => s + (x.active_alerts || 0), 0) ?? '—', sub: 'Kaikki kohteet', border: 'border-rose-400' },
          { label: 'CDP-rekisteröidyt', value: esg.sites?.filter(s => s.cdp_registered).length ?? '—', sub: `/ ${esg.total_sites} kohteesta`, border: 'border-blue-400' },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Sites breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Kaivosalueiden ESG-raportti</h2>
          <p className="text-xs text-slate-400 mt-0.5">opp_6e413bb7f7 · port 8007 · EITN Mining ESG Monitor</p>
        </div>
        <div className="divide-y divide-slate-100">
          {(esg.sites || []).map(site => (
            <div key={site.site_id} className="px-5 py-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800">{site.site_name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{site.country} · {site.mineral_type} {site.cdp_registered && <span className="ml-1 text-blue-600 font-medium">CDP ✓</span>}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${ratingColor(site.esg_rating)}`}>{site.esg_rating}</span>
                  <span className="text-lg font-bold text-slate-900">{site.esg_score?.toFixed(1)}</span>
                </div>
              </div>
              {/* E/S/G score bars */}
              <div className="grid grid-cols-3 gap-3 mb-3">
                {[
                  { label: 'Ympäristö', value: site.environmental_score, color: 'bg-emerald-500' },
                  { label: 'Sosiaalinen', value: site.social_score, color: 'bg-blue-500' },
                  { label: 'Hallinto', value: site.governance_score, color: 'bg-purple-500' },
                ].map(d => (
                  <div key={d.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">{d.label}</span>
                      <span className="font-semibold text-slate-700">{d.value?.toFixed(1)}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${d.color}`} style={{ width: `${Math.min(100, d.value || 0)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              {/* Operational metrics */}
              <div className="flex gap-4 text-xs text-slate-500 flex-wrap">
                <span>Uusiutuva energia: <span className="font-semibold text-emerald-700">{site.renewable_energy_pct?.toFixed(1)}%</span></span>
                <span>CO₂/t: <span className="font-semibold text-slate-700">{site.co2_per_tonne?.toFixed(4)}</span></span>
                <span>Vedenkierrätys: <span className="font-semibold text-cyan-700">{site.water_recycling_rate?.toFixed(1)}%</span></span>
                {site.active_alerts > 0 && <span className="text-rose-600 font-semibold">⚠ {site.active_alerts} hälytys</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Supply Chain & Geopolitical Risk Tab ────────────────────────────────────
const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function riskColor(score) {
  if (score >= 80) return '#ef4444';
  if (score >= 60) return '#f97316';
  if (score >= 40) return '#eab308';
  if (score >= 20) return '#84cc16';
  return '#22c55e';
}

function disruptionColor(pct) {
  if (pct >= 70) return '#ef4444';
  if (pct >= 40) return '#f97316';
  if (pct >= 20) return '#eab308';
  return '#22c55e';
}

function disruptionBadge(pct) {
  if (pct >= 70) return 'bg-rose-100 text-rose-700';
  if (pct >= 40) return 'bg-orange-100 text-orange-700';
  if (pct >= 20) return 'bg-amber-100 text-amber-700';
  return 'bg-emerald-100 text-emerald-700';
}

function severityBadge(s) {
  if (s >= 8) return 'bg-rose-100 text-rose-700';
  if (s >= 6) return 'bg-orange-100 text-orange-700';
  return 'bg-amber-100 text-amber-700';
}

function sentimentBadge(score) {
  if (score > 0.2)  return 'bg-emerald-100 text-emerald-700';
  if (score < -0.2) return 'bg-rose-100 text-rose-700';
  return 'bg-slate-100 text-slate-600';
}

function SupplyChainTab({ summary, events, countries, routes, news, products }) {
  const [mapTooltip, setMapTooltip] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('Kartta');
  const SUB_TABS = ['Kartta', 'Tapahtumat', 'Reitit', 'Uutiset'];

  const countryRiskByName = {};
  (countries || []).forEach(c => { countryRiskByName[c.country_name] = c.risk_score; });

  const activeEvents = (events || []).filter(e => e.is_active !== false);

  return (
    <div className="space-y-4">

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Global Risk Index',     value: summary?.global_risk_index?.toFixed(1) ?? '-',                                                       sub: '/ 100',                     border: 'border-rose-400',    color: 'text-rose-700'    },
          { label: 'Aktiiviset tapahtumat', value: summary?.active_events ?? activeEvents.length,                                                       sub: 'geopoliittinen',            border: 'border-orange-400',  color: 'text-orange-700'  },
          { label: 'Kriittiset maat',       value: summary?.critical_countries ?? '-',                                                                  sub: 'risk >= 80',                border: 'border-amber-400',   color: 'text-amber-700'   },
          { label: 'Keskim. hairio',        value: summary?.avg_disruption_pct != null ? `${summary.avg_disruption_pct.toFixed(0)}%` : '-',             sub: 'toimitusketjut',            border: 'border-purple-400',  color: 'text-purple-700'  },
          { label: 'SC Tuotteet',           value: (products || []).length,                                                                             sub: 'opp_e82d783afe p.8003',     border: 'border-blue-400',    color: 'text-blue-700'    },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color} mt-1`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Node attribution */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-5 py-3 flex items-center gap-3">
        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse flex-shrink-0" />
        <p className="text-xs text-indigo-700">
          <span className="font-semibold">opp_06ecdd1d8e</span> {'\u00b7'} Geopolitical Risk AI Scrambler {'\u00b7'} port 8010 {'\u00b7'}{' '}
          <span className="font-semibold">opp_e82d783afe</span> {'\u00b7'} Supply Chain Audit Ledger {'\u00b7'} port 8003
        </p>
      </div>

      {/* Sub-tab navigation */}
      <div className="flex gap-2">
        {SUB_TABS.map(t => (
          <button
            key={t}
            onClick={() => setActiveSubTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSubTab === t ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Kartta */}
      {activeSubTab === 'Kartta' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Geopoliittinen Riskikartta</h2>
            <p className="text-xs text-slate-400 mt-0.5">Vari = maariski (vihrea-punainen) {'\u00b7'} Ympyrat = aktiiviset tapahtumat {'\u00b7'} Viivat = hairintyneet reitit</p>
          </div>
          <div className="relative" onMouseLeave={() => setMapTooltip(null)}>
            {mapTooltip && (
              <div
                className="absolute z-50 bg-slate-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl pointer-events-none"
                style={{ left: mapTooltip.x, top: mapTooltip.y }}
              >
                <p className="font-semibold">{mapTooltip.title}</p>
                <p className="text-slate-300">{mapTooltip.sub}</p>
              </div>
            )}
            <ComposableMap
              projectionConfig={{ scale: 140, center: [20, 15] }}
              style={{ width: '100%', height: 'auto' }}
              viewBox="0 0 800 400"
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map(geo => {
                    const name = geo.properties.name;
                    const score = countryRiskByName[name] ?? 0;
                    const fill = score > 0 ? riskColor(score) : '#e2e8f0';
                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill={fill}
                        stroke="#fff"
                        strokeWidth={0.4}
                        style={{
                          default: { outline: 'none', opacity: score > 0 ? 0.85 : 1 },
                          hover:   { outline: 'none', opacity: 1, cursor: 'pointer' },
                          pressed: { outline: 'none' },
                        }}
                        onMouseEnter={(e) => {
                          if (score > 0) setMapTooltip({ x: e.nativeEvent.offsetX + 12, y: e.nativeEvent.offsetY - 8, title: name, sub: `Riski: ${score}/100` });
                        }}
                        onMouseMove={(e) => {
                          if (score > 0) setMapTooltip(prev => prev ? { ...prev, x: e.nativeEvent.offsetX + 12, y: e.nativeEvent.offsetY - 8 } : null);
                        }}
                        onMouseLeave={() => setMapTooltip(null)}
                      />
                    );
                  })
                }
              </Geographies>

              {/* Route lines */}
              {(routes || []).map((route, i) => (
                <MapLine
                  key={`route-${i}`}
                  from={[route.from_lon, route.from_lat]}
                  to={[route.to_lon, route.to_lat]}
                  stroke={disruptionColor(route.disruption_pct)}
                  strokeWidth={route.disruption_pct >= 60 ? 2 : 1.2}
                  strokeLinecap="round"
                  style={{ default: { strokeDasharray: route.disruption_pct >= 60 ? '5 4' : '0', outline: 'none' } }}
                />
              ))}

              {/* Event markers */}
              {activeEvents.map((evt, i) => (
                <Marker key={`evt-${i}`} coordinates={[evt.lon, evt.lat]}>
                  <circle
                    r={evt.severity >= 8 ? 7 : evt.severity >= 6 ? 5 : 4}
                    fill={evt.severity >= 8 ? '#ef4444' : evt.severity >= 6 ? '#f97316' : '#eab308'}
                    opacity={0.9}
                    stroke="#fff"
                    strokeWidth={1.5}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={(e) => setMapTooltip({ x: e.nativeEvent.offsetX + 12, y: e.nativeEvent.offsetY - 8, title: evt.title, sub: `Vakavuus: ${evt.severity}/10 \u00b7 ${evt.region}` })}
                    onMouseLeave={() => setMapTooltip(null)}
                  />
                </Marker>
              ))}
            </ComposableMap>

            {/* Legend */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center flex-wrap gap-4">
              {[['#22c55e','Alhainen'],['#eab308','Kohtalainen'],['#f97316','Korkea'],['#ef4444','Kriittinen']].map(([c,l]) => (
                <div key={l} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c }} />
                  <span className="text-xs text-slate-600">{l}</span>
                </div>
              ))}
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                <div className="w-6 border-t-2 border-dashed border-rose-400" />
                <span className="text-xs text-slate-600">Hairintynyt reitti</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-6 border-t-2 border-emerald-400" />
                <span className="text-xs text-slate-600">Toiminnassa</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tapahtumat */}
      {activeSubTab === 'Tapahtumat' && (
        <div className="space-y-3">
          {activeEvents.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400 text-sm">Ei aktiivisia tapahtumia</div>
          ) : activeEvents.map((evt, i) => (
            <div key={evt.id ?? i} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold text-slate-800 text-sm">{evt.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${severityBadge(evt.severity)}`}>
                      Vakavuus {evt.severity}/10
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{evt.event_type}</span>
                  </div>
                  <p className="text-xs text-slate-500">{evt.description}</p>
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0">{evt.region}</span>
              </div>
              <div className="flex flex-wrap gap-3 text-xs mt-2">
                {evt.price_impact_energy != null && (
                  <span className={`font-medium ${evt.price_impact_energy > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    Energia {evt.price_impact_energy > 0 ? '+' : ''}{evt.price_impact_energy}%
                  </span>
                )}
                {evt.price_impact_equity != null && (
                  <span className={`font-medium ${evt.price_impact_equity > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    Osakkeet {evt.price_impact_equity > 0 ? '+' : ''}{evt.price_impact_equity}%
                  </span>
                )}
                {evt.price_impact_shipping != null && (
                  <span className={`font-medium ${evt.price_impact_shipping > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    Rahti {evt.price_impact_shipping > 0 ? '+' : ''}{evt.price_impact_shipping}%
                  </span>
                )}
                {evt.supply_chain_disruption != null && (
                  <span className={`font-medium px-2 py-0.5 rounded-full ${disruptionBadge(evt.supply_chain_disruption)}`}>
                    SC hairio {evt.supply_chain_disruption}%
                  </span>
                )}
              </div>
              {evt.affected_sectors && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {(Array.isArray(evt.affected_sectors) ? evt.affected_sectors : (() => { try { return JSON.parse(evt.affected_sectors); } catch { return []; } })()).map((s, j) => (
                    <span key={j} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Reitit */}
      {activeSubTab === 'Reitit' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Toimitusketjureitit</h2>
            <p className="text-xs text-slate-400 mt-0.5">Hairioaste, viive ja uudelleenreitityssuositukset</p>
          </div>
          {(routes || []).length === 0 ? (
            <div className="px-5 py-10 text-center text-slate-400 text-sm">Ei reittidataa</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {[...(routes || [])].sort((a, b) => b.disruption_pct - a.disruption_pct).map((route, i) => (
                <div key={route.id ?? i} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-slate-800 text-sm">{route.from_location}</span>
                        <span className="text-slate-400 text-xs">-></span>
                        <span className="font-semibold text-slate-800 text-sm">{route.to_location}</span>
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{route.commodity}</span>
                      </div>
                    </div>
                    <span className={`text-sm font-bold px-3 py-1 rounded-lg flex-shrink-0 ${disruptionBadge(route.disruption_pct)}`}>
                      {route.disruption_pct}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${route.disruption_pct}%`, backgroundColor: disruptionColor(route.disruption_pct) }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    {route.extra_days_delay > 0 && <span>+{route.extra_days_delay} vrk viive</span>}
                    {route.extra_cost_pct > 0 && <span>+{route.extra_cost_pct}% kustannus</span>}
                    {route.reroute_suggestion && (
                      <span className="text-indigo-600 font-medium">Alt: {route.reroute_suggestion}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Uutiset */}
      {activeSubTab === 'Uutiset' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800">Geopoliittiset Uutiset</h2>
            <p className="text-xs text-slate-400 mt-0.5">AI-analysoitu sentimentti ja toimitusketjuvaikutus</p>
          </div>
          {(news || []).length === 0 ? (
            <div className="px-5 py-10 text-center text-slate-400 text-sm">Ei uutisia</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {(news || []).map((article, i) => (
                <div key={article.id ?? i} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 mt-0.5 ${sentimentBadge(article.sentiment_score ?? 0)}`}>
                      {article.sentiment_score != null
                        ? (article.sentiment_score > 0.2 ? 'Positiivinen' : article.sentiment_score < -0.2 ? 'Negatiivinen' : 'Neutraali')
                        : 'N/A'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 text-sm">{article.title}</p>
                      {article.summary && <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{article.summary}</p>}
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                        {article.source && <span>{article.source}</span>}
                        {article.supply_chain_relevance != null && (
                          <span className={article.supply_chain_relevance > 0.5 ? 'text-rose-500 font-medium' : ''}>
                            SC {(article.supply_chain_relevance * 100).toFixed(0)}%
                          </span>
                        )}
                        {article.published_at && <span>{new Date(article.published_at).toLocaleDateString('fi-FI')}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}

// ── Digital Twin Tab (opp_f6aaccf54a + DRES) ─────────────────────────────────
function DigitalTwinTab({ twins, anomalies, iotDashboard, geothermal, predictions, devices, environment }) {
  const [sub, setSub] = useState('twins');
  const SUB_TABS = [
    { id: 'twins',      label: 'Twins',       node: 'opp_f6aaccf54a · 8008' },
    { id: 'energy',     label: 'Energy',      node: 'DRES · 8015' },
    { id: 'anomalies',  label: 'Anomalies',   node: 'opp_f6aaccf54a · 8008' },
    { id: 'optimize',   label: 'Optimization', node: 'DRES · 8013/8014' },
  ];
  const active = SUB_TABS.find(t => t.id === sub);

  // Build a quick lookup: twin_id → twin name
  const twinNames = twins.reduce((m, t) => { m[t.id] = t.name || t.asset_name; return m; }, {});

  const criticalCount = anomalies.filter(a => a.severity === 'critical' || (a.z_score ?? 0) > 3).length;

  // Unit hints based on property name — exact match first, then keyword fallbacks
  const UNIT_MAP = {
    wind_speed: 'm/s', rotor_speed: 'rpm', power_output: 'kW', nacelle_temperature: '°C',
    blade_pitch: '°', supply_air_temp: '°C', return_air_temp: '°C',
    compressor_pressure: 'bar', fan_speed: 'rpm', energy_consumption: 'kW',
    motor_current: 'A', motor_temp: '°C', belt_speed: 'm/s', load_weight: 'kg',
    vibration: 'mm/s²', temperature: '°C', pressure: 'bar', humidity: '%',
    voltage: 'V', current: 'A', frequency: 'Hz',
  };
  const unitOf = (prop) => {
    if (!prop) return '';
    if (UNIT_MAP[prop]) return UNIT_MAP[prop];
    const p = prop.toLowerCase();
    if (p.includes('temp')) return '°C';
    if (p.includes('vibr')) return 'mm/s²';
    if (p.includes('press')) return 'bar';
    if (p.includes('humid')) return '%';
    if (p.includes('current')) return 'A';
    if (p.includes('voltage')) return 'V';
    if (p.includes('power') || p.includes('energy')) return 'kW';
    if (p.includes('speed') && p.includes('wind')) return 'm/s';
    if (p.includes('speed')) return 'rpm';
    return '';
  };

  return (
    <div className="space-y-4">

      {/* DRES environmental alert banner */}
      {environment?.flood && environment.flood.flood_probability >= 0.5 && (
        <div className={`rounded-xl border px-5 py-3 flex items-start gap-3 ${
          environment.flood.flood_probability >= 0.7 ? 'bg-rose-50 border-rose-300' : 'bg-amber-50 border-amber-300'
        }`}>
          <span className="text-xl flex-shrink-0">{environment.flood.flood_probability >= 0.7 ? '🌊' : '⚠️'}</span>
          <div>
            <p className={`text-sm font-bold ${environment.flood.flood_probability >= 0.7 ? 'text-rose-800' : 'text-amber-800'}`}>
              DRES Flood Alert — {(environment.flood.flood_probability * 100).toFixed(0)}% probability
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Water level: <strong>{environment.flood.water_level} m</strong> · Rainfall: <strong>{environment.flood.rainfall} mm</strong>
              {environment.weather && ` · Wind: ${environment.weather.wind_speed} m/s · Humidity: ${environment.weather.humidity}%`}
            </p>
            {environment.weather?.forecast && (
              <p className="text-xs text-slate-500 mt-0.5 italic">{environment.weather.forecast}</p>
            )}
          </div>
        </div>
      )}

      {/* Summary stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Digital Twins',     value: iotDashboard?.total_twins ?? twins.length,           sub: 'Active IoT assets',         border: 'border-violet-400' },
          { label: 'Critical Alerts',   value: criticalCount,                                        sub: `/ ${anomalies.length} total`, border: criticalCount > 0 ? 'border-rose-400' : 'border-emerald-400' },
          { label: 'Telemetry Records', value: iotDashboard?.total_telemetry_records ?? '—',         sub: 'Stored data points',        border: 'border-sky-400'    },
          { label: 'Geothermal',        value: geothermal ? `${geothermal.current_output_mw?.toFixed(1)} MW` : '—', sub: 'PID controller output', border: 'border-amber-400' },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${s.border} p-4 shadow-sm`}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Sub-navigation */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1">
            {SUB_TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setSub(t.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  sub === t.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {t.label}
                {t.id === 'anomalies' && criticalCount > 0 && (
                  <span className="ml-1.5 bg-rose-500 text-white text-xs px-1.5 py-0.5 rounded-full">{criticalCount}</span>
                )}
              </button>
            ))}
          </div>
          {active && <span className="text-xs text-slate-400 font-mono">{active.node}</span>}
        </div>
      </div>

      {/* Twins */}
      {sub === 'twins' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {twins.length === 0 ? (
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
              Digital Twin IoT Bridge unavailable (port 8008)
            </div>
          ) : twins.map(twin => {
            const twinAnomalies = anomalies.filter(a => a.twin_id === twin.id);
            const criticalTwin = twinAnomalies.filter(a => a.severity === 'critical' || (a.z_score ?? 0) > 3).length;
            return (
              <div key={twin.id} className={`bg-white rounded-xl border shadow-sm p-5 ${criticalTwin > 0 ? 'border-rose-200' : 'border-slate-200'}`}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-800 mb-0.5">{twin.name || twin.asset_name}</h3>
                    <p className="text-xs text-slate-500">{twin.location ?? twin.asset_id} · {twin.asset_type ?? twin.type}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {criticalTwin > 0 && (
                      <span className="bg-rose-100 text-rose-700 text-xs font-semibold px-2 py-1 rounded-full">{criticalTwin} critical</span>
                    )}
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      twin.status === 'active' || twin.status === 'online' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>{twin.status}</span>
                  </div>
                </div>
                {twin.submodels && twin.submodels.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {twin.submodels.map((sm, i) => (
                      <span key={i} className="text-xs bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full">
                        {sm.id_short || sm.name || sm}
                      </span>
                    ))}
                  </div>
                )}
                {twinAnomalies.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {twinAnomalies.slice(0, 3).map((a, i) => (
                      <div key={i} className={`flex items-center justify-between text-xs rounded-lg px-3 py-1.5 ${
                        a.severity === 'critical' || (a.z_score ?? 0) > 3 ? 'bg-rose-50 border border-rose-200' : 'bg-amber-50 border border-amber-200'
                      }`}>
                        <span className="font-medium text-slate-700 capitalize">{a.property_name}</span>
                        <div className="flex items-center gap-2 text-slate-500">
                          <span className="font-mono">{a.current_value?.toFixed(1)} {unitOf(a.property_name)}</span>
                          {a.z_score != null && <span className="font-mono text-rose-600">z={a.z_score.toFixed(2)}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Energy — DRES geothermal + devices */}
      {sub === 'energy' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-slate-800">Geothermal Plant — PID Controller</h2>
                <span className="text-xs text-slate-400 font-mono">DRES · 8015</span>
              </div>
              {geothermal ? (
                <div className="space-y-3">
                  {[
                    { label: 'Output',     value: `${geothermal.current_output_mw?.toFixed(2)} MW`,                              color: 'text-amber-700' },
                    { label: 'Setpoint',   value: `${geothermal.setpoint_mw?.toFixed(2)} MW`,                                    color: 'text-slate-800' },
                    { label: 'Temperature', value: `${geothermal.temperature_c?.toFixed(1)} °C`,                                  color: geothermal.temperature_c > 200 ? 'text-rose-700' : 'text-slate-700' },
                    { label: 'Pressure',   value: `${geothermal.pressure_bar?.toFixed(1)} bar`,                                   color: 'text-slate-700' },
                    { label: 'Valve',      value: `${geothermal.valve_opening_percent?.toFixed(1) ?? (geothermal.valve_opening * 100)?.toFixed(1)} %`, color: 'text-sky-700' },
                  ].map(r => (
                    <div key={r.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                      <span className="text-sm text-slate-500">{r.label}</span>
                      <span className={`text-sm font-bold ${r.color}`}>{r.value}</span>
                    </div>
                  ))}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700 mt-2">
                    <span className="font-semibold">PID:</span> Proportional–Integral–Derivative controller maintains output at setpoint
                  </div>
                </div>
              ) : (
                <div className="text-slate-400 text-sm py-6 text-center">DRES geothermal service unavailable (port 8015)</div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-slate-800">Microgrid Devices</h2>
                <span className="text-xs text-slate-400 font-mono">DRES · 8012</span>
              </div>
              {devices.length === 0 ? (
                <div className="text-slate-400 text-sm py-6 text-center">DRES microgrid service unavailable (port 8012)</div>
              ) : (
                <div className="space-y-4">
                  {devices.map((d, i) => {
                    const isBattery = d.type === 'battery';
                    const chargeLevel = d.details?.charge_level ?? d.details?.soc ?? null;
                    const isCharging = d.status === 'charging';
                    const isDischarging = d.status === 'discharging';
                    const minsToFull = (isCharging && chargeLevel != null)
                      ? Math.round((100 - chargeLevel) * 1.8)   // rough: ~1.8 min per 1% at 2C
                      : null;
                    const minsToEmpty = (isDischarging && chargeLevel != null)
                      ? Math.round(chargeLevel * 1.8)
                      : null;

                    const statusColor = isCharging ? 'bg-sky-100 text-sky-700' :
                      isDischarging ? 'bg-amber-100 text-amber-700' :
                      d.status === 'online' || d.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                      d.status === 'idle' ? 'bg-slate-100 text-slate-500' :
                      'bg-slate-100 text-slate-600';

                    const barColor = chargeLevel >= 80 ? 'bg-emerald-500' :
                      chargeLevel >= 40 ? 'bg-sky-500' :
                      chargeLevel >= 20 ? 'bg-amber-500' : 'bg-rose-500';

                    return (
                      <div key={i} className={`rounded-xl border p-4 ${isCharging ? 'border-sky-200 bg-sky-50/40' : 'border-slate-200'}`}>
                        {/* Header row */}
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{d.id}</p>
                            <p className="text-xs text-slate-400 capitalize mt-0.5">{d.type}</p>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold capitalize ${statusColor}`}>
                            {isCharging ? '⚡ Charging' : d.status}
                          </span>
                        </div>

                        {/* Battery charge level */}
                        {isBattery && chargeLevel != null && (
                          <div className="mt-1">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-xs text-slate-500">Charge level</span>
                              <span className={`text-sm font-bold ${
                                chargeLevel >= 80 ? 'text-emerald-700' :
                                chargeLevel >= 40 ? 'text-sky-700' :
                                chargeLevel >= 20 ? 'text-amber-700' : 'text-rose-700'
                              }`}>{chargeLevel.toFixed(1)} %</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-3 relative overflow-hidden">
                              <div
                                className={`h-3 rounded-full transition-all duration-700 ${barColor} ${isCharging ? 'animate-pulse' : ''}`}
                                style={{ width: `${chargeLevel}%` }}
                              />
                            </div>
                            {/* Time estimate */}
                            {minsToFull != null && (
                              <p className="text-xs text-sky-600 mt-1.5 font-medium">
                                ~{minsToFull >= 60 ? `${Math.floor(minsToFull/60)}h ${minsToFull%60}m` : `${minsToFull} min`} to full charge
                              </p>
                            )}
                            {minsToEmpty != null && (
                              <p className="text-xs text-amber-600 mt-1.5 font-medium">
                                ~{minsToEmpty >= 60 ? `${Math.floor(minsToEmpty/60)}h ${minsToEmpty%60}m` : `${minsToEmpty} min`} remaining
                              </p>
                            )}
                          </div>
                        )}

                        {/* Other details fields */}
                        {d.details && Object.entries(d.details)
                          .filter(([k]) => k !== 'charge_level' && k !== 'soc')
                          .map(([k, v]) => (
                            <div key={k} className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                              <span className="text-xs text-slate-500 capitalize">{k.replace(/_/g, ' ')}</span>
                              <span className="text-xs font-mono text-slate-700">{typeof v === 'number' ? v.toFixed(2) : String(v)}</span>
                            </div>
                          ))
                        }

                        {/* ML charge forecast from predictions */}
                        {isBattery && predictions?.energy_forecasts?.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-100">
                            <p className="text-xs text-slate-400 mb-1.5 font-medium">ML Forecast (24h)</p>
                            {predictions.energy_forecasts.map((f, fi) => (
                              <div key={fi} className="flex items-center justify-between text-xs">
                                <span className="text-slate-600 capitalize">{f.source === 'solar' ? '☀️ Solar generation' : f.source}</span>
                                <span className="font-mono font-semibold text-emerald-700">+{f.predicted_production_kwh?.toFixed(1)} kWh</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* DRES Environmental conditions */}
          {environment && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {environment.weather && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-slate-800">Weather Conditions</h2>
                    <span className="text-xs text-slate-400 font-mono">DRES · 8011</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Temperature', value: `${environment.weather.temperature} °C`, color: 'text-slate-800' },
                      { label: 'Humidity',    value: `${environment.weather.humidity} %`,     color: environment.weather.humidity > 80 ? 'text-amber-700' : 'text-slate-700' },
                      { label: 'Wind Speed',  value: `${environment.weather.wind_speed} m/s`, color: environment.weather.wind_speed > 20 ? 'text-rose-700' : 'text-sky-700' },
                    ].map(r => (
                      <div key={r.label} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                        <span className="text-sm text-slate-500">{r.label}</span>
                        <span className={`text-sm font-bold ${r.color}`}>{r.value}</span>
                      </div>
                    ))}
                    {environment.weather.forecast && (
                      <p className="text-xs text-slate-500 italic pt-1">{environment.weather.forecast}</p>
                    )}
                  </div>
                </div>
              )}
              {environment.flood && (
                <div className={`rounded-xl border shadow-sm p-5 ${
                  environment.flood.flood_probability >= 0.7 ? 'bg-rose-50 border-rose-300' : 'bg-amber-50 border-amber-200'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-rose-800">Flood Risk Monitor</h2>
                    <span className="text-xs text-slate-400 font-mono">DRES · 8011</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Flood Probability', value: `${(environment.flood.flood_probability * 100).toFixed(0)} %`, color: environment.flood.flood_probability >= 0.7 ? 'text-rose-700' : 'text-amber-700' },
                      { label: 'Water Level',        value: `${environment.flood.water_level} m`,  color: environment.flood.water_level > 5 ? 'text-rose-700' : 'text-slate-700' },
                      { label: 'Rainfall',           value: `${environment.flood.rainfall} mm`,    color: environment.flood.rainfall > 100 ? 'text-rose-700' : 'text-slate-700' },
                    ].map(r => (
                      <div key={r.label} className="flex items-center justify-between py-2 border-b border-rose-100 last:border-0">
                        <span className="text-sm text-slate-600">{r.label}</span>
                        <span className={`text-sm font-bold ${r.color}`}>{r.value}</span>
                      </div>
                    ))}
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-slate-500 mb-1">
                        <span>Flood risk level</span>
                        <span>{(environment.flood.flood_probability * 100).toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-white/80 rounded-full h-2">
                        <div className={`h-2 rounded-full transition-all ${environment.flood.flood_probability >= 0.7 ? 'bg-rose-500' : 'bg-amber-500'}`}
                          style={{ width: `${environment.flood.flood_probability * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Anomalies */}
      {sub === 'anomalies' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-800">Active Anomalies</h2>
              <p className="text-xs text-slate-400 mt-0.5">opp_f6aaccf54a · port 8008 · Digital Twin IoT Bridge</p>
            </div>
            {criticalCount > 0 && (
              <span className="bg-rose-100 text-rose-700 text-xs font-semibold px-3 py-1 rounded-full">
                {criticalCount} critical
              </span>
            )}
          </div>
          {anomalies.length === 0 ? (
            <div className="px-5 py-10 text-center text-slate-400 text-sm">No active anomalies</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-2.5 text-slate-500 font-medium">Asset</th>
                  <th className="text-left px-5 py-2.5 text-slate-500 font-medium">Property</th>
                  <th className="text-right px-5 py-2.5 text-slate-500 font-medium">Value</th>
                  <th className="text-left px-5 py-2.5 text-slate-500 font-medium hidden lg:table-cell">Expected Range</th>
                  <th className="text-right px-5 py-2.5 text-slate-500 font-medium">Z-score</th>
                  <th className="text-center px-5 py-2.5 text-slate-500 font-medium">Severity</th>
                </tr>
              </thead>
              <tbody>
                {[...anomalies].sort((a, b) => (b.z_score ?? 0) - (a.z_score ?? 0)).map((a, i) => {
                  const isCrit = a.severity === 'critical' || (a.z_score ?? 0) > 3;
                  const unit = unitOf(a.property_name);
                  const twinName = twinNames[a.twin_id] || `Asset #${a.twin_id}`;
                  return (
                    <tr key={i} className={`border-b border-slate-100 last:border-0 ${isCrit ? 'bg-rose-50/40' : 'hover:bg-slate-50'}`}>
                      <td className="px-5 py-3 text-slate-700 font-medium">{twinName}</td>
                      <td className="px-5 py-3 text-slate-600 capitalize">{a.property_name}</td>
                      <td className="px-5 py-3 text-right font-mono text-slate-800">
                        {a.current_value?.toFixed(2)} {unit}
                      </td>
                      <td className="px-5 py-3 text-slate-400 font-mono text-xs hidden lg:table-cell">
                        {a.expected_range_min?.toFixed(2)} – {a.expected_range_max?.toFixed(2)} {unit}
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-bold">
                        <span className={isCrit ? 'text-rose-600' : 'text-amber-600'}>
                          {a.z_score?.toFixed(2) ?? '—'}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          isCrit ? 'bg-rose-100 text-rose-700' : a.severity === 'high' ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700'
                        }`}>{a.severity}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Optimization — DRES ML predictions */}
      {sub === 'optimize' && (
        <div className="space-y-4">
          {predictions ? (
            <>
              {predictions.energy_forecasts?.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold text-slate-800">ML Energy Forecasts</h2>
                    <span className="text-xs text-slate-400 font-mono">DRES · 8013</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {predictions.energy_forecasts.map((f, i) => (
                      <div key={i} className="bg-slate-50 rounded-lg border border-slate-200 p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-slate-800 capitalize">{f.source === 'solar' ? '☀️ Solar' : f.source}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            f.confidence >= 0.7 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>{((f.confidence ?? 0) * 100).toFixed(0)}% confidence</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{f.predicted_production_kwh?.toFixed(1)} <span className="text-sm font-normal text-slate-500">kWh</span></p>
                        <p className="text-xs text-slate-400 mt-1">24h forecast</p>
                        <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                          <div className={`h-1.5 rounded-full ${f.confidence >= 0.7 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${(f.confidence ?? 0) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {predictions.risk_assessments?.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                  <h2 className="text-sm font-semibold text-slate-800 mb-4">Risk Assessments — DRES ML</h2>
                  <div className="space-y-3">
                    {predictions.risk_assessments.map((r, i) => {
                      // Normalize risk type descriptions to English (DRES service returns Finnish)
                      const RISK_DESC = {
                        grid_outage: 'High flood probability increases the risk of electrical grid damage.',
                        equipment_failure: 'Elevated vibration and temperature anomalies indicate potential equipment failure.',
                        flood_damage: 'Rising water levels and rainfall exceed safety thresholds.',
                        solar_intermittency: 'Cloud cover and storm conditions may reduce solar output significantly.',
                      };
                      const desc = RISK_DESC[r.risk_type] ?? r.description;
                      return (
                        <div key={i} className={`rounded-lg border p-4 ${r.probability >= 0.6 ? 'bg-rose-50 border-rose-200' : r.probability >= 0.3 ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold text-slate-800 capitalize">{r.risk_type.replace(/_/g, ' ')}</span>
                            <span className={`text-sm font-bold ${r.probability >= 0.6 ? 'text-rose-700' : r.probability >= 0.3 ? 'text-amber-700' : 'text-emerald-700'}`}>
                              {((r.probability ?? 0) * 100).toFixed(0)}%
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">{desc}</p>
                          <div className="w-full bg-white/60 rounded-full h-1.5 mt-2">
                            <div className={`h-1.5 rounded-full ${r.probability >= 0.6 ? 'bg-rose-500' : r.probability >= 0.3 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${(r.probability ?? 0) * 100}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
              DRES predictive analytics service unavailable (port 8013).<br />
              <span className="text-xs mt-1 block">Start DRES: <code className="bg-slate-100 px-1.5 py-0.5 rounded">docker compose -f docker-compose.sampo.yml -p dres up -d</code></span>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
