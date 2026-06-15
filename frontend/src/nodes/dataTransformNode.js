// dataTransformNode.js — Transforms data from one format to another

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DataTransformNode = ({ id, data }) => {
  const [transform, setTransform] = useState(data?.transform || 'JSON → CSV');

  return (
    <BaseNode
      id={id}
      title="Data Transform"
      nodeType="dataTransform"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[{ id: 'output', label: 'Output' }]}
      fields={[
        {
          id: 'transform',
          label: 'Transform',
          type: 'select',
          value: transform,
          onChange: (e) => setTransform(e.target.value),
          options: [
            'JSON → CSV',
            'CSV → JSON',
            'Flatten',
            'Stringify',
            'Parse JSON',
            'Base64 Encode',
            'Base64 Decode',
          ],
        },
      ]}
    />
  );
};
