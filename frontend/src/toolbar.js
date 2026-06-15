// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e8edf3',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow: '0 1px 0 #e8edf3',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        overflowX: 'auto',
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          paddingRight: 16,
          borderRight: '1px solid #e8edf3',
          marginRight: 4,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: '#6366f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            color: '#ffffff',
          }}
        >
          ⚡
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#1a202c',
            fontFamily: 'var(--font)',
            letterSpacing: '-0.02em',
          }}
        >
          VectorShift
        </span>
      </div>

      {/* All node type buttons in a flat row — matches VectorShift's actual toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flex: 1,
        }}
      >
        <DraggableNode type="customInput"   label="Input" />
        <DraggableNode type="customOutput"  label="Output" />
        <DraggableNode type="text"          label="Text" />
        <DraggableNode type="llm"           label="LLM" />
        <DraggableNode type="condition"     label="Condition" />
        <DraggableNode type="apiCall"       label="API Call" />
        <DraggableNode type="dataTransform" label="Transform" />
        <DraggableNode type="merge"         label="Merge" />
        <DraggableNode type="timer"         label="Timer" />
      </div>
    </div>
  );
};
