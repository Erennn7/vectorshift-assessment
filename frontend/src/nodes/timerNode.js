// timerNode.js — Delays pipeline execution by a configurable amount

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || '1000');
  const [mode, setMode] = useState(data?.mode || 'Fixed');

  return (
    <BaseNode
      id={id}
      title="Timer"
      nodeType="timer"
      inputs={[{ id: 'trigger', label: 'Trigger' }]}
      outputs={[{ id: 'done', label: 'Done' }]}
      fields={[
        {
          id: 'mode',
          label: 'Mode',
          type: 'select',
          value: mode,
          onChange: (e) => setMode(e.target.value),
          options: ['Fixed', 'Random', 'Exponential Backoff'],
        },
        {
          id: 'delay',
          label: mode === 'Random' ? 'Max Delay (ms)' : 'Delay (ms)',
          type: 'number',
          value: delay,
          onChange: (e) => setDelay(e.target.value),
          placeholder: '1000',
        },
      ]}
    />
  );
};
