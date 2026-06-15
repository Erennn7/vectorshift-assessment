// BaseNode.js — Central reusable node component for all pipeline nodes

import { Handle, Position } from 'reactflow';

const NODE_COLORS = {
  default:       '#6366f1',
  input:         '#60a5fa',
  output:        '#4ade80',
  llm:           '#a78bfa',
  text:          '#fbbf24',
  condition:     '#f97316',
  apiCall:       '#22d3ee',
  dataTransform: '#34d399',
  timer:         '#c084fc',
  merge:         '#fb923c',
};

const INPUT_HANDLE_COLOR = '#94a3b8';

const styles = {
  node: {
    background: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.06)',
    minWidth: 220,
    fontFamily: 'var(--font)',
    position: 'relative',
    overflow: 'visible',
  },
  header: (color) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px',
    borderBottom: '1px solid #f0f2f5',
    borderRadius: '8px 8px 0 0',
    background: '#fafbfc',
  }),
  iconBadge: (color) => ({
    width: 22,
    height: 22,
    borderRadius: 5,
    background: `${color}1a`,
    border: `1px solid ${color}33`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),
  iconDot: (color) => ({
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: color,
  }),
  title: {
    fontSize: 12,
    fontWeight: 600,
    color: '#1a202c',
    letterSpacing: '0.01em',
  },
  body: {
    padding: '10px 14px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  fieldRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: '#718096',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  input: {
    background: '#f7f8fa',
    border: '1px solid #e2e8f0',
    borderRadius: '5px',
    color: '#1a202c',
    fontSize: 12,
    padding: '5px 8px',
    outline: 'none',
    width: '100%',
    fontFamily: 'var(--font)',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  },
  select: {
    background: '#f7f8fa',
    border: '1px solid #e2e8f0',
    borderRadius: '5px',
    color: '#1a202c',
    fontSize: 12,
    padding: '5px 8px',
    outline: 'none',
    width: '100%',
    fontFamily: 'var(--font)',
    cursor: 'pointer',
    transition: 'border-color 0.15s ease',
    appearance: 'auto',
  },
  // Pill badge that floats outside the node next to a handle dot.
  // zIndex: 10 ensures it renders above ReactFlow's SVG edge layer.
  handlePill: {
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
    background: '#f0f4f8',
    border: '1px solid #e2e8f0',
    zIndex: 10,
  },
};

export const BaseNode = ({
  id,
  title,
  inputs = [],
  outputs = [],
  fields = [],
  children,
  accentColor,
  nodeType = 'default',
}) => {
  const color = accentColor || NODE_COLORS[nodeType] || NODE_COLORS.default;

  const focusOn  = (e) => { e.target.style.borderColor = color; e.target.style.boxShadow = `0 0 0 3px ${color}20`; };
  const focusOff = (e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; };

  const renderField = (field) => {
    if (field.type === 'select') {
      return (
        <div key={field.id} style={styles.fieldRow}>
          <span style={styles.fieldLabel}>{field.label}</span>
          <select
            style={styles.select}
            value={field.value}
            onChange={field.onChange}
            onFocus={focusOn}
            onBlur={focusOff}
          >
            {(field.options || []).map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      );
    }
    return (
      <div key={field.id} style={styles.fieldRow}>
        <span style={styles.fieldLabel}>{field.label}</span>
        <input
          type={field.type || 'text'}
          style={styles.input}
          value={field.value}
          onChange={field.onChange}
          placeholder={field.placeholder || ''}
          onFocus={focusOn}
          onBlur={focusOff}
        />
      </div>
    );
  };

  return (
    <div style={styles.node}>
      {/* Header */}
      <div style={styles.header(color)}>
        <div style={styles.iconBadge(color)}>
          <div style={styles.iconDot(color)} />
        </div>
        <span style={styles.title}>{title}</span>
      </div>

      {/* Body */}
      <div style={styles.body}>
        {fields.map(renderField)}
        {children}
      </div>

      {/* Input handles + pill labels — labels sit to the LEFT of the node card */}
      {inputs.map((inp, i) => {
        const topPct = ((i + 1) / (inputs.length + 1)) * 100;
        return (
          <div key={inp.id}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${inp.id}`}
              style={{ top: `${topPct}%`, background: INPUT_HANDLE_COLOR }}
            />
            <span
              style={{
                ...styles.handlePill,
                top: `${topPct}%`,
                right: 'calc(100% + 10px)',
                transform: 'translateY(-50%)',
                color: '#718096',
              }}
            >
              {inp.label}
            </span>
          </div>
        );
      })}

      {/* Output handles + pill labels — labels sit to the RIGHT of the node card */}
      {outputs.map((out, i) => {
        const topPct = ((i + 1) / (outputs.length + 1)) * 100;
        return (
          <div key={out.id}>
            <Handle
              type="source"
              position={Position.Right}
              id={`${id}-${out.id}`}
              style={{ top: `${topPct}%`, background: color }}
            />
            <span
              style={{
                ...styles.handlePill,
                top: `${topPct}%`,
                left: 'calc(100% + 10px)',
                transform: 'translateY(-50%)',
                color,
                background: `${color}12`,
                borderColor: `${color}30`,
              }}
            >
              {out.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
