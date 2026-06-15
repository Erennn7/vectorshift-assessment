// apiCallNode.js — Makes an HTTP request to an external endpoint

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APICallNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  const [headers, setHeaders] = useState(data?.headers || '');

  return (
    <BaseNode
      id={id}
      title="API Call"
      nodeType="apiCall"
      inputs={[{ id: 'body', label: 'Body' }]}
      outputs={[
        { id: 'response', label: 'Response' },
        { id: 'error', label: 'Error' },
      ]}
      fields={[
        {
          id: 'method',
          label: 'Method',
          type: 'select',
          value: method,
          onChange: (e) => setMethod(e.target.value),
          options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        },
        {
          id: 'url',
          label: 'URL',
          type: 'text',
          value: url,
          onChange: (e) => setUrl(e.target.value),
          placeholder: 'https://api.example.com/endpoint',
        },
        {
          id: 'headers',
          label: 'Auth Header',
          type: 'text',
          value: headers,
          onChange: (e) => setHeaders(e.target.value),
          placeholder: 'Bearer <token>',
        },
      ]}
    />
  );
};
