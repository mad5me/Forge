'use client';

import { useMemo } from 'react';
import type { SkillProgressNode } from '@/types/domain';

export function SkillGraph({ nodes }: { nodes: SkillProgressNode[] }) {
  const max = useMemo(() => Math.max(...nodes.map((n) => n.complexityScore), 1), [nodes]);

  return (
    <div className="glass" style={{ padding: '1rem' }}>
      <h3>Skill Tree Graph</h3>
      <svg viewBox="0 0 500 180" width="100%" height={180}>
        {nodes.map((node, idx) => {
          const x = 40 + idx * 65;
          const radius = 10 + (node.complexityScore / max) * 18;
          return (
            <g key={node.skill}>
              <circle cx={x} cy={90} r={radius} fill="rgba(124,58,237,0.45)" stroke="white" strokeWidth={1} />
              <text x={x} y={140} textAnchor="middle" fontSize={10} fill="white">
                {node.skill}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
