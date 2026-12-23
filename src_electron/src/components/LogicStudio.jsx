/**
 * SuperCalcee Logic & Complexity Studio Component
 * ================================================
 *
 * Exposes FastAPI Boolean Logic Simplification (/logic/simplify)
 * and Asymptotic Big-O Growth Classification (/cs/big-o).
 *
 * @component
 * @license MIT
 */

import React, { useState } from 'react';
import { Binary, Play, Copy, Check } from 'lucide-react';
import { domainsApi } from '../api/index.js';

const LogicStudio = ({ onCalculationComplete }) => {
  const [tab, setTab] = useState('logic');
  const [logicExpr, setLogicExpr] = useState('(A & B) | (A & ~B)');
  const [fnExpr, setFnExpr] = useState('n * log(n)');
  const [gnExpr, setGnExpr] = useState('n^2');

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCompute = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setCopied(false);

    try {
      let res;
      if (tab === 'logic') {
        res = await domainsApi.logic.simplify(logicExpr, { timeout: 8000 });
      } else {
        res = await domainsApi.computerScience.bigO(
          fnExpr.replace(/\^/g, '**'),
          gnExpr.replace(/\^/g, '**'),
          { timeout: 8000 }
        );
      }

      if (res && res.success) {
        const val = res.data?.result ?? res.data ?? res.result;
        const formatted = typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val);
        setResult(formatted);
        if (onCalculationComplete) {
          onCalculationComplete({
            timestamp: new Date().toLocaleTimeString(),
            formulaName: tab === 'logic' ? 'Logic Simplifier' : 'Big-O Classifier',
            expression: tab === 'logic' ? logicExpr : `${fnExpr} vs ${gnExpr}`,
            result: formatted,
          });
        }
      } else {
        setError(res?.error?.message || res?.detail || 'Computation failed.');
      }
    } catch (err) {
      setError(err.message || 'Backend unreachable.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard?.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    fontSize: '1rem',
    fontFamily: 'monospace',
    background: '#000',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '8px',
    color: '#fff',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FF9500', margin: '0 0 0.5rem 0' }}>
          <Binary size={24} />
          Logic &amp; Asymptotic Complexity
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
          Simplify propositional Boolean expressions and classify algorithm growth rates via SymPy.
        </p>
      </div>

      <div style={{
        display: 'flex',
        gap: '8px',
        padding: '6px',
        background: '#1C1C1E',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        marginBottom: '1.5rem',
      }}>
        <button
          type="button"
          onClick={() => { setTab('logic'); setResult(null); setError(null); }}
          style={{
            flex: 1,
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 500,
            cursor: 'pointer',
            background: tab === 'logic' ? '#FF9500' : 'transparent',
            color: tab === 'logic' ? '#000' : '#E5E5EA',
          }}
        >
          Boolean Logic Simplifier
        </button>
        <button
          type="button"
          onClick={() => { setTab('bigo'); setResult(null); setError(null); }}
          style={{
            flex: 1,
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 500,
            cursor: 'pointer',
            background: tab === 'bigo' ? '#FF9500' : 'transparent',
            color: tab === 'bigo' ? '#000' : '#E5E5EA',
          }}
        >
          Big-O Growth Classifier
        </button>
      </div>

      <div className="glass-panel" style={{ background: '#1C1C1E', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
        {tab === 'logic' ? (
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>
              Boolean Expression (supports <code>&amp;</code>, <code>|</code>, <code>~</code>, <code>∧</code>, <code>∨</code>, <code>→</code>):
            </label>
            <input
              type="text"
              value={logicExpr}
              onChange={(e) => setLogicExpr(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
              style={inputStyle}
            />
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>f(n):</label>
              <input
                type="text"
                value={fnExpr}
                onChange={(e) => setFnExpr(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>g(n):</label>
              <input
                type="text"
                value={gnExpr}
                onChange={(e) => setGnExpr(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                style={inputStyle}
              />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleCompute}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '12px 24px',
            background: '#FF9500',
            color: '#000',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: isLoading ? 'wait' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Play size={18} fill="#000" />
          {isLoading ? 'Computing...' : tab === 'logic' ? 'Simplify Expression' : 'Classify Growth Rate'}
        </button>

        {error && (
          <div style={{ marginTop: '1rem', padding: '0.9rem', background: 'rgba(239,68,68,0.15)', borderLeft: '4px solid #ef4444', borderRadius: '6px', color: '#fca5a5', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        {result && !error && (
          <div style={{ marginTop: '1.25rem', background: '#000', border: '1px solid rgba(255,149,0,0.4)', borderRadius: '12px', padding: '1.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: '#A5A5A5' }}>Result</span>
              <button
                type="button"
                onClick={handleCopy}
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', color: '#E5E5EA', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'monospace', color: '#fff', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogicStudio;
