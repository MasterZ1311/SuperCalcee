/**
 * SuperCalcee Numerical Solvers Component
 * ======================================
 *
 * Interactive workbench backed by FastAPI + SciPy/NumPy verified numerical solvers:
 *  - Root finding: f(x) = 0 with convergence & residual checks
 *  - Definite integration: adaptive quadrature on [a, b]
 *  - Differentiation: Richardson extrapolation f'(x0)
 *  - Limits: one-sided or two-sided limit evaluation with divergence detection
 *
 * @component
 * @license MIT
 */

import React, { useState, useRef } from 'react';
import { Sigma, Play, XCircle, Copy, Check, Info } from 'lucide-react';
import { domainsApi } from '../api/index.js';

const MODES = [
  { id: 'root', label: 'Root Finder', desc: 'Solve f(x) = 0 numerically with residual verification', preset: 'x^3 - 2*x - 5' },
  { id: 'integrate', label: 'Definite Integral', desc: 'Adaptive quadrature for ∫ f(x) dx over [a, b]', preset: 'sin(x)^2' },
  { id: 'differentiate', label: 'Derivative f′(x₀)', desc: 'Adaptive Richardson extrapolation at point x₀', preset: 'exp(-x^2)' },
  { id: 'limit', label: 'Numerical Limit', desc: 'Evaluate lim f(x) as x → x₀ from left, right, or both sides', preset: 'sin(x)/x' },
];

const NumericalSolvers = ({ onCalculationComplete }) => {
  const [mode, setMode] = useState('root');
  const [expr, setExpr] = useState(MODES[0].preset);
  const [variable, setVariable] = useState('x');
  const [initialGuess, setInitialGuess] = useState('2');
  const [boundA, setBoundA] = useState('0');
  const [boundB, setBoundB] = useState('3.14159265359');
  const [x0, setX0] = useState('1');
  const [direction, setDirection] = useState('both');

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [latency, setLatency] = useState(null);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef(null);

  const currentMode = MODES.find((m) => m.id === mode) || MODES[0];

  const handleSwitchMode = (id) => {
    setMode(id);
    setResult(null);
    setError(null);
    const target = MODES.find((m) => m.id === id);
    if (target) {
      setExpr(target.preset);
      if (id === 'limit') setX0('0');
      else if (id === 'differentiate') setX0('1');
    }
  };

  const handleCancel = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      setIsLoading(false);
    }
  };

  const handleCompute = async () => {
    if (!expr.trim()) {
      setError('Expression cannot be empty.');
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setError(null);
    setResult(null);
    setCopied(false);

    const normalizedExpr = expr.replace(/\^/g, '**');
    const options = { signal: controller.signal, timeout: 10000 };
    const start = performance.now();

    try {
      let res;
      if (mode === 'root') {
        res = await domainsApi.numerical.root(
          { expr: normalizedExpr, variable, initial_guess: parseFloat(initialGuess) || 0 },
          options
        );
      } else if (mode === 'integrate') {
        res = await domainsApi.numerical.integrate(
          { expr: normalizedExpr, variable, a: parseFloat(boundA), b: parseFloat(boundB) },
          options
        );
      } else if (mode === 'differentiate') {
        res = await domainsApi.numerical.differentiate(
          { expr: normalizedExpr, variable, x0: parseFloat(x0) },
          options
        );
      } else {
        res = await domainsApi.numerical.limit(
          { expr: normalizedExpr, variable, x0: parseFloat(x0), direction },
          options
        );
      }

      setLatency(Math.round(performance.now() - start));

      if (res && res.success) {
        const payload = res.data?.result ?? res.data ?? res.result ?? res;
        setResult(payload);
        if (onCalculationComplete) {
          const displayVal = typeof payload === 'object' ? (payload.value ?? payload.root ?? JSON.stringify(payload)) : payload;
          onCalculationComplete({
            timestamp: new Date().toLocaleTimeString(),
            formulaName: `Numerical: ${currentMode.label}`,
            expression: expr,
            result: String(displayVal),
          });
        }
      } else {
        setError(res?.error?.message || res?.detail || 'Solver failed.');
      }
    } catch (err) {
      if (err.name !== 'AbortError' && err.code !== 'CANCELLED') {
        setError(err.message || 'Backend unreachable or calculation failed.');
      }
    } finally {
      setIsLoading(false);
      abortRef.current = null;
    }
  };

  const primaryValue = (() => {
    if (result === null) return '';
    if (typeof result !== 'object') return String(result);
    if (result.value !== undefined) return String(result.value);
    if (result.root !== undefined) return String(result.root);
    return JSON.stringify(result, null, 2);
  })();

  const handleCopy = () => {
    if (!primaryValue) return;
    navigator.clipboard?.writeText(primaryValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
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
          <Sigma size={24} />
          Verified Numerical Solvers
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
          High-precision SciPy/NumPy root finding, adaptive quadrature, differentiation, and limits with error bounds.
        </p>
      </div>

      {/* Mode Tabs */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        padding: '6px',
        background: '#1C1C1E',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        marginBottom: '1.5rem',
      }}>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => handleSwitchMode(m.id)}
            style={{
              flex: '1 1 auto',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 500,
              cursor: 'pointer',
              border: 'none',
              background: mode === m.id ? '#FF9500' : 'transparent',
              color: mode === m.id ? '#000' : '#E5E5EA',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="glass-panel" style={{ background: '#1C1C1E', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#A5A5A5', fontSize: '0.9rem', marginBottom: '1rem' }}>
          <Info size={16} />
          <span>{currentMode.desc}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>
              Function f({variable}):
            </label>
            <input
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Variable:</label>
              <input
                type="text"
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                style={inputStyle}
              />
            </div>

            {mode === 'root' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Initial Guess (x₀):</label>
                <input
                  type="number"
                  step="any"
                  value={initialGuess}
                  onChange={(e) => setInitialGuess(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                  style={inputStyle}
                />
              </div>
            )}

            {mode === 'integrate' && (
              <>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Lower Bound (a):</label>
                  <input
                    type="number"
                    step="any"
                    value={boundA}
                    onChange={(e) => setBoundA(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Upper Bound (b):</label>
                  <input
                    type="number"
                    step="any"
                    value={boundB}
                    onChange={(e) => setBoundB(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                    style={inputStyle}
                  />
                </div>
              </>
            )}

            {(mode === 'differentiate' || mode === 'limit') && (
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Point (x₀):</label>
                <input
                  type="number"
                  step="any"
                  value={x0}
                  onChange={(e) => setX0(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleCompute(); }}
                  style={inputStyle}
                />
              </div>
            )}

            {mode === 'limit' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#E5E5EA', marginBottom: '4px' }}>Direction:</label>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="both">Both sides</option>
                  <option value="right">Right (x → x₀⁺)</option>
                  <option value="left">Left (x → x₀⁻)</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleCompute}
            disabled={isLoading}
            style={{
              flex: 1,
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
            {isLoading ? 'Solving...' : `Compute ${currentMode.label}`}
          </button>

          {isLoading && (
            <button
              type="button"
              onClick={handleCancel}
              style={{
                padding: '12px 18px',
                background: 'rgba(239, 68, 68, 0.2)',
                color: '#ef4444',
                border: '1px solid #ef4444',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <XCircle size={18} />
              Cancel
            </button>
          )}
        </div>

        {error && (
          <div style={{
            marginTop: '1.2rem',
            padding: '1rem',
            background: 'rgba(239, 68, 68, 0.15)',
            borderLeft: '4px solid #ef4444',
            borderRadius: '6px',
            color: '#fca5a5',
            fontSize: '0.9rem',
          }}>
            {error}
          </div>
        )}

        {result !== null && !error && (
          <div style={{
            marginTop: '1.5rem',
            background: '#000',
            border: '1px solid rgba(255, 149, 0, 0.4)',
            borderRadius: '12px',
            padding: '1.2rem',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: '#A5A5A5' }}>Verified Numerical Output</span>
                {latency !== null && (
                  <span style={{ fontSize: '0.75rem', color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                    {latency}ms
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#E5E5EA',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {copied ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div style={{ fontSize: '1.4rem', fontFamily: 'monospace', color: '#fff', wordBreak: 'break-all' }}>
              {primaryValue}
            </div>
            {typeof result === 'object' && result !== null && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '0.75rem', fontSize: '0.8rem', color: '#A5A5A5', fontFamily: 'monospace' }}>
                {result.status && <span>status: {result.status}</span>}
                {result.error_estimate !== undefined && <span>error_est: {result.error_estimate}</span>}
                {result.residual !== undefined && <span>residual: {result.residual}</span>}
                {result.method && <span>method: {result.method}</span>}
                {result.iterations !== undefined && <span>iters: {result.iterations}</span>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NumericalSolvers;
