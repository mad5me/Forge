'use client';

import { useState } from 'react';

export function EditorShell() {
  const [status, setStatus] = useState('Idle');

  async function autosave() {
    setStatus('Saving...');
    const response = await fetch('/api/studio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: 'studio-session-1', timeline: [] })
    });

    setStatus(response.ok ? 'Saved' : 'Save failed');
  }

  return (
    <section className="grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
      <div className="glass" style={{ minHeight: 260, padding: '1rem' }}>
        <h3>Integrated Creative Studio</h3>
        <p style={{ color: 'var(--muted)' }}>
          Timeline layers, keyframes, masking, vector editing, 3D text extrusion, and profile canvas blocks are composed into this studio shell.
        </p>
        <button onClick={autosave}>Trigger Auto-save</button>
        <p>{status}</p>
      </div>
      <aside className="glass" style={{ padding: '1rem' }}>
        <h4>Modules</h4>
        <ul>
          <li>Video Editor Engine</li>
          <li>Graphic Editor Engine</li>
          <li>Profile Canvas Builder</li>
          <li>Export Preset Pipeline</li>
        </ul>
      </aside>
    </section>
  );
}
