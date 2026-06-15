// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      const isDAG = data.is_dag;

      setToast({
        type: isDAG ? 'success' : 'error',
        title: 'Pipeline Analysis',
        message: `${data.num_nodes} node${data.num_nodes !== 1 ? 's' : ''}, ${data.num_edges} edge${data.num_edges !== 1 ? 's' : ''}`,
        detail: isDAG ? 'Valid DAG ✓' : 'Contains Cycles ✗',
      });

      setTimeout(() => setToast(null), 5000);
    } catch (err) {
      setToast({
        type: 'error',
        title: 'Connection Error',
        message: 'Could not reach the backend.',
        detail: err.message,
      });
      setTimeout(() => setToast(null), 5000);
    } finally {
      setLoading(false);
    }
  };

  const toastBorderColor = toast?.type === 'success' ? '#22c55e' : '#ef4444';
  const toastDetailColor = toast?.type === 'success' ? '#16a34a' : '#dc2626';

  return (
    <>
      {/* Submit bar */}
      <div
        style={{
          background: '#ffffff',
          borderTop: '1px solid #e8edf3',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        <span
          style={{
            color: 'var(--text-muted)',
            fontSize: 12,
            fontFamily: 'var(--font)',
          }}
        >
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            background: loading ? '#a5b4fc' : '#6366f1',
            color: '#ffffff',
            border: 'none',
            borderRadius: 6,
            padding: '9px 24px',
            fontSize: 13,
            fontWeight: 600,
            fontFamily: 'var(--font)',
            cursor: loading ? 'not-allowed' : 'pointer',
            letterSpacing: '0.01em',
            transition: 'background 0.15s ease',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.background = '#4f46e5';
          }}
          onMouseLeave={(e) => {
            if (!loading) e.currentTarget.style.background = '#6366f1';
          }}
        >
          {loading ? 'Analysing…' : 'Run Analysis'}
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div
          onClick={() => setToast(null)}
          style={{
            position: 'fixed',
            bottom: 72,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            background: '#ffffff',
            border: `1px solid ${toastBorderColor}`,
            borderLeft: `4px solid ${toastBorderColor}`,
            borderRadius: 8,
            padding: '14px 20px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
            minWidth: 300,
            maxWidth: 440,
            cursor: 'pointer',
            animation: 'slideUp 0.25s ease',
            fontFamily: 'var(--font)',
          }}
        >
          <style>{`
            @keyframes slideUp {
              from { opacity: 0; transform: translateX(-50%) translateY(16px); }
              to   { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
          `}</style>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <span style={{ fontSize: 18, lineHeight: 1, flexShrink: 0 }}>
              {toast.type === 'success' ? '✅' : '❌'}
            </span>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#1a202c',
                  marginBottom: 3,
                }}
              >
                {toast.title}
              </div>
              <div style={{ fontSize: 12, color: '#718096', marginBottom: 5 }}>
                {toast.message}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: toastDetailColor,
                }}
              >
                {toast.detail}
              </div>
            </div>
            <span style={{ fontSize: 16, color: '#a0aec0', flexShrink: 0, lineHeight: 1 }}>
              ×
            </span>
          </div>
        </div>
      )}
    </>
  );
};
