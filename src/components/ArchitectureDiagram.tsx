import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Database, FileCode2, Layers, Cpu, Monitor } from 'lucide-react';
import type { ArchitectureEdge, ArchitectureNode } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ArchitectureDiagramProps {
  projectName: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  compact?: boolean;
}

const LAYER_STYLES: Record<ArchitectureNode['layer'], { badge: string; accent: string }> = {
  client: { badge: 'Client Layer', accent: 'var(--accent-secondary)' },
  api: { badge: 'API & Gateway', accent: 'var(--accent-primary)' },
  engine: { badge: 'Core Engine', accent: 'var(--accent-primary)' },
  data: { badge: 'Data Store', accent: 'var(--accent-secondary)' },
  external: { badge: 'Services / Export', accent: 'var(--text-secondary)' },
};

function LayerIcon({ layer }: { layer: ArchitectureNode['layer'] }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (layer) {
    case 'client':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'api':
      return <Layers className={cls} aria-hidden="true" />;
    case 'engine':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'data':
      return <Database className={cls} aria-hidden="true" />;
    default:
      return <FileCode2 className={cls} aria-hidden="true" />;
  }
}

export function ArchitectureDiagram({ projectName, nodes, edges, compact = false }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const reducedMotion = useReducedMotion();
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
          Interactive Architecture Flow · {projectName} (click a layer to inspect verified files)
        </p>
        {!compact && (
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            {nodes.length} Layers · {edges.length} Verified Paths
          </span>
        )}
      </div>

      {/* Node Topology */}
      <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
        <div
          className={`grid gap-3 ${
            nodes.length === 5
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {nodes.map((node, index) => {
            const selected = node.id === activeNode?.id;
            const styleMeta = LAYER_STYLES[node.layer];
            return (
              <div key={node.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={selected}
                  className={`flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                    selected
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] shadow-sm'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: styleMeta.accent }}
                      >
                        <LayerIcon layer={node.layer} />
                        {styleMeta.badge}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">0{index + 1}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{node.label}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{node.sublabel}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {node.sourceFiles.length} {node.sourceFiles.length === 1 ? 'file' : 'files'}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        selected ? 'bg-[var(--accent-secondary)]' : 'bg-[var(--border-strong)]'
                      }`}
                    />
                  </div>
                </button>

                {index < nodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center px-1 text-[var(--accent-primary)] lg:flex"
                  >
                    {reducedMotion ? (
                      <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                    ) : (
                      <motion.div
                        animate={{ x: [0, 3, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.25 }}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Data Flows Legend */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
          {edges.map((edge, idx) => {
            const fromNode = nodes.find((n) => n.id === edge.from);
            const toNode = nodes.find((n) => n.id === edge.to);
            return (
              <div
                key={`${edge.from}-${edge.to}-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
              >
                <span className="font-medium text-[var(--text-primary)]">{fromNode?.label.split(' ')[0]}</span>
                <span className="text-[var(--accent-primary)]">→</span>
                <span className="font-medium text-[var(--text-primary)]">{toNode?.label.split(' ')[0]}</span>
                <span className="text-[var(--text-muted)]">· {edge.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Layer Inspection Panel */}
      {activeNode && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                Inspected Layer · {LAYER_STYLES[activeNode.layer].badge}
              </span>
              <h5 className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">{activeNode.label}</h5>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{activeNode.details}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeNode.sourceFiles.map((file) => (
              <code
                key={file}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                {file}
              </code>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
