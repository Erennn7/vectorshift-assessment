// mergeNode.js — Combines multiple pipeline inputs into one output

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'Concat');

  return (
    <BaseNode
      id={id}
      title="Merge"
      nodeType="merge"
      inputs={[
        { id: 'input1', label: 'Input 1' },
        { id: 'input2', label: 'Input 2' },
        { id: 'input3', label: 'Input 3' },
      ]}
      outputs={[{ id: 'merged', label: 'Merged' }]}
      fields={[
        {
          id: 'strategy',
          label: 'Merge Strategy',
          type: 'select',
          value: strategy,
          onChange: (e) => setStrategy(e.target.value),
          options: ['Concat', 'Zip', 'Merge Object', 'First Non-null', 'Array Push'],
        },
      ]}
    />
  );
};
