// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      nodeType="input"
      outputs={[{ id: 'value', label: 'Value' }]}
      fields={[
        {
          id: 'name',
          label: 'Name',
          type: 'text',
          value: currName,
          onChange: (e) => setCurrName(e.target.value),
        },
        {
          id: 'type',
          label: 'Type',
          type: 'select',
          value: inputType,
          onChange: (e) => setInputType(e.target.value),
          options: ['Text', 'File'],
        },
      ]}
    />
  );
};
