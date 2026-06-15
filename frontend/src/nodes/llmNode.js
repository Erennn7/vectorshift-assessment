// llmNode.js

import { BaseNode } from './BaseNode';

const infoStyle = {
  fontSize: 11,
  color: 'var(--text-muted)',
  lineHeight: 1.5,
  padding: '2px 0',
};

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      nodeType="llm"
      inputs={[
        { id: 'system', label: 'System' },
        { id: 'prompt', label: 'Prompt' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
    >
      <p style={infoStyle}>
        Large Language Model node. Connect a system prompt and user prompt to generate a response.
      </p>
    </BaseNode>
  );
};
