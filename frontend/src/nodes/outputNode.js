// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      nodeType="output"
      inputs={[{ id: 'value', label: 'Value' }]}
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
          value: outputType,
          onChange: (e) => setOutputType(e.target.value),
          options: ['Text', 'Image'],
        },
      ]}
    />
  );
};
