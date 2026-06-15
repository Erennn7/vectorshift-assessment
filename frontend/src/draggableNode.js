// draggableNode.js

const NODE_ICONS = {
  customInput:   '↗',
  llm:           '◈',
  customOutput:  '↙',
  text:          'T',
  condition:     '⟐',
  apiCall:       '⊕',
  dataTransform: '⇄',
  timer:         '◷',
  merge:         '⊞',
};

const NODE_COLORS = {
  customInput:   '#60a5fa',
  llm:           '#a78bfa',
  customOutput:  '#4ade80',
  text:          '#fbbf24',
  condition:     '#f97316',
  apiCall:       '#22d3ee',
  dataTransform: '#34d399',
  timer:         '#c084fc',
  merge:         '#fb923c',
};

export const DraggableNode = ({ type, label }) => {
  const color = NODE_COLORS[type] || '#6366f1';
  const icon  = NODE_ICONS[type]  || '●';

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
      style={{
        cursor: 'grab',
        width: 72,
        padding: '10px 8px 8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        borderRadius: 8,
        background: '#ffffff',
        border: '1px solid #e8edf3',
        transition: 'border-color 0.12s ease, background 0.12s ease, box-shadow 0.12s ease',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = '#f7f8ff';
        e.currentTarget.style.borderColor = `${color}88`;
        e.currentTarget.style.boxShadow = `0 2px 8px rgba(0,0,0,0.08)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '#ffffff';
        e.currentTarget.style.borderColor = '#e8edf3';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Icon container — colored tint matching the node type */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: `${color}15`,
          border: `1px solid ${color}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          color,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Label below icon */}
      <span
        style={{
          color: '#374151',
          fontSize: 11,
          fontWeight: 500,
          fontFamily: 'var(--font)',
          textAlign: 'center',
          lineHeight: 1.2,
        }}
      >
        {label}
      </span>
    </div>
  );
};