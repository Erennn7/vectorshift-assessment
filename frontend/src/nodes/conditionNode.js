// conditionNode.js — Routes data based on a boolean condition

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [operator, setOperator] = useState(data?.operator || '==');

  return (
    <BaseNode
      id={id}
      title="Condition"
      nodeType="condition"
      inputs={[{ id: 'data', label: 'Data' }]}
      outputs={[
        { id: 'true', label: 'True' },
        { id: 'false', label: 'False' },
      ]}
      fields={[
        {
          id: 'operator',
          label: 'Operator',
          type: 'select',
          value: operator,
          onChange: (e) => setOperator(e.target.value),
          options: ['==', '!=', '>', '<', '>=', '<=', 'contains', 'startsWith', 'endsWith'],
        },
        {
          id: 'condition',
          label: 'Compare Value',
          type: 'text',
          value: condition,
          onChange: (e) => setCondition(e.target.value),
          placeholder: 'e.g. "active" or 42',
        },
      ]}
    />
  );
};
