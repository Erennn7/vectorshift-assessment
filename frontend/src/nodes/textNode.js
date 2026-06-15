// textNode.js

import { useState, useRef, useEffect, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const VAR_REGEX = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;

const MIN_W = 200;
const MAX_W = 400;

const VAR_HANDLE_COLOR = '#60a5fa';

// Shared font metrics — must match the textarea exactly.
const FONT_STYLE = {
  fontSize: '12px',
  fontFamily: 'var(--font)',
  lineHeight: '1.5',
  padding: '6px 8px',
  letterSpacing: 'normal',
};

// Pill label floating to the LEFT of the node, same style as BaseNode handlePill.
// zIndex: 10 ensures it renders above ReactFlow's SVG edge layer.
const varHandleLabelStyle = {
  position: 'absolute',
  fontSize: 9,
  fontWeight: 500,
  fontFamily: 'var(--font)',
  letterSpacing: '0.03em',
  pointerEvents: 'none',
  whiteSpace: 'nowrap',
  lineHeight: '14px',
  padding: '1px 5px',
  borderRadius: 4,
  color: VAR_HANDLE_COLOR,
  background: `${VAR_HANDLE_COLOR}15`,
  border: `1px solid ${VAR_HANDLE_COLOR}40`,
  zIndex: 10,
};

function extractVariables(text) {
  const vars = new Set();
  const re = new RegExp(VAR_REGEX.source, VAR_REGEX.flags);
  let match;
  while ((match = re.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const mirrorRef = useRef(null);
  const variables = extractVariables(currText);

  const adjustSize = useCallback(() => {
    const el = textareaRef.current;
    const mirror = mirrorRef.current;
    if (!el || !mirror) return;

    // ── Width: measure the widest line via the mirror span ──────────────────
    const longestLine = currText
      .split('\n')
      .reduce((a, b) => (b.length > a.length ? b : a), '');
    mirror.textContent = longestLine || ' ';

    const mirrorW = mirror.scrollWidth + 2;
    const newW = Math.min(Math.max(mirrorW, MIN_W), MAX_W);
    el.style.width = `${newW}px`;

    // ── Height ───────────────────────────────────────────────────────────────
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [currText]);

  useEffect(() => {
    adjustSize();
  }, [currText, adjustSize]);

  const handleChange = (e) => setCurrText(e.target.value);

  const varHandles = variables.map((varName, i) => {
    const topPct = ((i + 1) / (variables.length + 1)) * 100;
    return (
      <div key={varName}>
        <Handle
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{ top: `${topPct}%`, background: VAR_HANDLE_COLOR }}
        />
        {/* Pill label outside node to the left, zIndex keeps it above edges */}
        <span
          style={{
            ...varHandleLabelStyle,
            top: `${topPct}%`,
            right: 'calc(100% + 10px)',
            transform: 'translateY(-50%)',
          }}
        >
          {`{{${varName}}}`}
        </span>
      </div>
    );
  });

  return (
    <BaseNode
      id={id}
      title="Text"
      nodeType="text"
      outputs={[{ id: 'output', label: 'Output' }]}
    >
      {varHandles}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{
          fontSize: 10,
          fontWeight: 500,
          color: '#718096',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          Text
        </span>

        {/* Hidden mirror span for width measurement */}
        <span
          ref={mirrorRef}
          aria-hidden="true"
          style={{
            ...FONT_STYLE,
            position: 'absolute',
            visibility: 'hidden',
            whiteSpace: 'pre',
            pointerEvents: 'none',
            top: 0,
            left: 0,
          }}
        />

        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleChange}
          onFocus={(e) => {
            e.target.style.borderColor = '#fbbf24';
            e.target.style.boxShadow = '0 0 0 3px #fbbf2420';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e2e8f0';
            e.target.style.boxShadow = 'none';
          }}
          rows={1}
          spellCheck={false}
          style={{
            ...FONT_STYLE,
            background: '#f7f8fa',
            border: '1px solid #e2e8f0',
            borderRadius: '5px',
            color: '#1a202c',
            outline: 'none',
            resize: 'none',
            overflowY: 'hidden',
            overflowX: 'hidden',
            display: 'block',
            width: MIN_W,
            minWidth: MIN_W,
            maxWidth: MAX_W,
            transition: 'border-color 0.15s ease, box-shadow 0.15s ease, width 0.12s ease',
            boxSizing: 'border-box',
          }}
        />

        {variables.length > 0 && (
          <span style={{ fontSize: 9, color: VAR_HANDLE_COLOR, letterSpacing: '0.04em', marginTop: 2 }}>
            {variables.length} variable{variables.length > 1 ? 's' : ''} detected
          </span>
        )}
      </div>
    </BaseNode>
  );
};
