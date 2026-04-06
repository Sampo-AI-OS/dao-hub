// src/components/Dashboard.js
import React, { useEffect, useRef, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import { useAuth } from '../App';

const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/ws/metrics';

export default function Dashboard() {
  const [metrics, setMetrics] = useState([]);
  const [vesting, setVesting] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [ethicsEvals, setEthicsEvals] = useState([]);
  const [ethicsAudit, setEthicsAudit] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [evalStatus, setEvalStatus] = useState('');
  const wsRef = useRef(null);
  const { logout } = useAuth();

  // Initial data load
  useEffect(() => {
    const load = async () => {
      try {
        const [mRes, tRes, pRes, eRes, aRes] = await Promise.all([
          api.get('/metrics?limit=50'),
          api.get('/tokens'),
          api.get('/proposals'),
          api.get('/ethics/evaluations?limit=50').catch(() => ({ data: [] })),
          api.get('/ethics/audit').catch(() => ({ data: null })),
        ]);
        setMetrics(mRes.data);
        setTokens(tRes.data);
        setProposals(pRes.data);
        setEthicsEvals(eRes.data);
        setEthicsAudit(aRes.data);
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

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">Loading…</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center bg-gray-900 text-red-400">{error}</div>;

  // Prepare chart data — aggregate by dimension
  const chartData = metrics.slice(0, 20).map(m => ({
    timestamp: new Date(m.timestamp).toLocaleTimeString(),
    [m.dimension]: parseFloat(m.value),
  }));

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">DAO Governance Dashboard</h1>
        <button onClick={logout} className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600">Logout</button>
      </div>

      {/* Metrics chart */}
      <section className="bg-gray-800 rounded-lg p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Ecosystem Metrics (live)</h2>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="timestamp" stroke="#9CA3AF" tick={{ fontSize: 11 }} />
            <YAxis stroke="#9CA3AF" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
            <Legend />
            <Line type="monotone" dataKey="TVL" stroke="#60A5FA" dot={false} />
            <Line type="monotone" dataKey="Staking" stroke="#34D399" dot={false} />
            <Line type="monotone" dataKey="Liquidity" stroke="#F59E0B" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </section>

      {/* Vesting + evaluate */}
      <section className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-xl font-semibold">Vesting Executions</h2>
          <select
            className="bg-gray-700 text-white rounded px-2 py-1 text-sm"
            value={selectedToken || ''}
            onChange={e => setSelectedToken(Number(e.target.value))}
          >
            {tokens.map(t => <option key={t.id} value={t.id}>{t.symbol}</option>)}
          </select>
          <button onClick={handleEvaluate} className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded text-sm font-medium transition-colors">
            Evaluate Conditions
          </button>
          {evalStatus && <span className="text-sm text-green-400">{evalStatus}</span>}
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="text-left py-2">Date</th>
              <th className="text-right py-2">Amount</th>
              <th className="text-right py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {vesting.length === 0 ? (
              <tr><td colSpan={3} className="text-gray-500 py-4 text-center">No executions yet</td></tr>
            ) : vesting.map(ex => (
              <tr key={ex.id} className="border-b border-gray-700">
                <td className="py-2">{new Date(ex.executed_at).toLocaleString()}</td>
                <td className="text-right py-2">{ex.amount}</td>
                <td className="text-right py-2">
                  <span className={`px-2 py-1 rounded text-xs ${ex.status === 'executed' ? 'bg-green-800 text-green-300' : 'bg-yellow-800 text-yellow-300'}`}>
                    {ex.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Ethics Evaluations */}
      <section className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Ethics Engine Evaluations</h2>
          {ethicsAudit && ethicsAudit.total_proposals > 0 && (
            <div className="flex gap-3 text-xs">
              <span className="bg-green-800 text-green-300 px-2 py-1 rounded">✓ {ethicsAudit.approved} approved</span>
              <span className="bg-yellow-800 text-yellow-300 px-2 py-1 rounded">⚠ {ethicsAudit.needs_review} review</span>
              <span className="bg-red-800 text-red-300 px-2 py-1 rounded">✗ {ethicsAudit.rejected} rejected</span>
              <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded">avg ethics {ethicsAudit.avg_overall_ethics_score?.toFixed(3)}</span>
              <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded">avg gini {ethicsAudit.avg_gini_coefficient?.toFixed(3)}</span>
            </div>
          )}
        </div>
        {ethicsEvals.length === 0 ? (
          <p className="text-gray-500 text-sm">No evaluations yet — submit proposals to the Ethics Engine (Node #2, port 8006)</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700 text-left">
                <th className="py-2 pr-4">Proposal</th>
                <th className="py-2 pr-4">Verdict</th>
                <th className="py-2 pr-3 text-right">Ethics</th>
                <th className="py-2 pr-3 text-right">Gini</th>
                <th className="py-2 pr-3 text-right">Public Benefit</th>
                <th className="py-2 pr-3 text-right">Evidence</th>
                <th className="py-2 text-right">Biases</th>
              </tr>
            </thead>
            <tbody>
              {ethicsEvals.map(e => (
                <tr key={e.id} className="border-b border-gray-700 hover:bg-gray-750">
                  <td className="py-2 pr-4 font-medium max-w-xs truncate" title={e.proposal_name}>{e.proposal_name}</td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      e.recommendation === 'approve' ? 'bg-green-800 text-green-300' :
                      e.recommendation === 'review'  ? 'bg-yellow-800 text-yellow-300' :
                                                       'bg-red-800 text-red-300'
                    }`}>
                      {e.recommendation === 'approve' ? '✓ APPROVE' :
                       e.recommendation === 'review'  ? '⚠ REVIEW' : '✗ REJECT'}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    <span className={e.overall_ethics_score >= 0.75 ? 'text-green-400' : e.overall_ethics_score >= 0.50 ? 'text-yellow-400' : 'text-red-400'}>
                      {e.overall_ethics_score?.toFixed(3)}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    <span className={e.gini_coefficient <= 0.20 ? 'text-green-400' : e.gini_coefficient <= 0.40 ? 'text-yellow-400' : 'text-red-400'}>
                      {e.gini_coefficient?.toFixed(4)}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    <span className={e.public_benefit_score >= 0.50 ? 'text-green-400' : 'text-red-400'}>
                      {e.public_benefit_score?.toFixed(3)}
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right tabular-nums">
                    <span className={e.evidence_quality_score >= 0.60 ? 'text-green-400' : 'text-red-400'}>
                      {e.evidence_quality_score?.toFixed(3)}
                    </span>
                  </td>
                  <td className="py-2 text-right">
                    {e.bias_flags?.length > 0 ? (
                      <span className="text-orange-400 text-xs" title={e.bias_flags.map(b => b.bias_type).join(', ')}>
                        ⚠ {e.bias_flags.length}
                      </span>
                    ) : (
                      <span className="text-green-400 text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Proposals */}
      <section className="bg-gray-800 rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Governance Proposals</h2>
        {proposals.length === 0 ? (
          <p className="text-gray-500 text-sm">No proposals yet</p>
        ) : proposals.map(p => (
          <div key={p.id} className="border border-gray-700 rounded p-3 mb-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">{p.title}</h3>
                {p.description && <p className="text-gray-400 text-sm mt-1">{p.description}</p>}
              </div>
              <span className={`text-xs px-2 py-1 rounded ml-4 ${
                p.status === 'passed' ? 'bg-green-800 text-green-300' :
                p.status === 'rejected' ? 'bg-red-800 text-red-300' :
                p.status === 'open' ? 'bg-blue-800 text-blue-300' :
                'bg-gray-700 text-gray-400'
              }`}>{p.status}</span>
            </div>
            <div className="flex gap-4 mt-2 text-sm text-gray-400">
              <span>✓ {p.votes_for}</span>
              <span>✗ {p.votes_against}</span>
              <span>— {p.votes_abstain}</span>
              <span>Quorum: {p.quorum_threshold}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
