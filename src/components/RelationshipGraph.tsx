import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  CHARACTERS,
  GRAPH_EDGES,
  GRAPH_NODES,
  type GraphEdge,
  type GraphNode,
} from '../data/jinghongData';

interface RelationshipGraphProps {
  onSelectCharacter: (id: string) => void;
}

type ClusterFilter = 'all' | 'tinglan' | 'yuan' | 'zixi' | 'outer';

const CLUSTER_TABS: { id: ClusterFilter; label: string }[] = [
  { id: 'all', label: '全图脉络 (24)' },
  { id: 'tinglan', label: '祁听澜核心圈' },
  { id: 'yuan', label: '祁渊与五峰友朋' },
  { id: 'zixi', label: '子溪谷与半妖' },
  { id: 'outer', label: '外域与散记' },
];

const EDGE_STYLE_MAP: Record<
  GraphEdge['category'],
  { color: string; dash?: string; label: string }
> = {
  kinship: { color: '#44403C', label: '血缘 / 夫妻 / 养育' },
  master: { color: '#1E3A8A', label: '师徒 / 抚育' },
  love: { color: '#9A3412', label: '爱人 / 伴侣' },
  friend: { color: '#14532D', dash: '5 4', label: '友人 / 忘年交 / 迷弟' },
  guard: { color: '#78350F', dash: '2 3', label: '亲卫 / 专属医师' },
};

const REALM_FILL_MAP: Record<GraphNode['realm'], { fill: string; stroke: string; text: string }> = {
  仙界: { fill: '#FBF9F5', stroke: '#1E3A8A', text: '#1C1917' },
  魔界: { fill: '#FBF9F5', stroke: '#9A3412', text: '#1C1917' },
  妖界: { fill: '#FBF9F5', stroke: '#14532D', text: '#1C1917' },
  '跨界 / 隐世': { fill: '#FBF9F5', stroke: '#78350F', text: '#1C1917' },
};

export function RelationshipGraph({ onSelectCharacter }: RelationshipGraphProps) {
  const [clusterFilter, setClusterFilter] = useState<ClusterFilter>('all');
  const [focusedNodeId, setFocusedNodeId] = useState<string>('qi-tinglan');

  const focusedChar = useMemo(
    () => CHARACTERS.find((c) => c.id === focusedNodeId) ?? CHARACTERS[0],
    [focusedNodeId],
  );

  // Determine highlighted nodes & edges based on focused node + cluster filter
  const { visibleNodeIds, activeNodeIds, activeEdgeKeys } = useMemo(() => {
    const clusterMatched = new Set<string>();
    if (clusterFilter === 'all') {
      GRAPH_NODES.forEach((n) => clusterMatched.add(n.id));
    } else {
      GRAPH_NODES.forEach((n) => {
        if (n.cluster === clusterFilter || n.cluster === 'core') {
          clusterMatched.add(n.id);
        }
      });
      // Also include 1-hop neighbors of cluster nodes so cross-circle links stay coherent
      GRAPH_EDGES.forEach((edge) => {
        const fromNode = GRAPH_NODES.find((n) => n.id === edge.from);
        const toNode = GRAPH_NODES.find((n) => n.id === edge.to);
        if (fromNode?.cluster === clusterFilter) clusterMatched.add(edge.to);
        if (toNode?.cluster === clusterFilter) clusterMatched.add(edge.from);
      });
    }

    const activeNodes = new Set<string>([focusedNodeId]);
    const activeEdges = new Set<string>();

    GRAPH_EDGES.forEach((edge) => {
      if (edge.from === focusedNodeId || edge.to === focusedNodeId) {
        activeNodes.add(edge.from);
        activeNodes.add(edge.to);
        activeEdges.add(`${edge.from}->${edge.to}`);
      }
    });

    return {
      visibleNodeIds: clusterMatched,
      activeNodeIds: activeNodes,
      activeEdgeKeys: activeEdges,
    };
  }, [clusterFilter, focusedNodeId]);

  const directConnections = useMemo(() => {
    return GRAPH_EDGES.filter(
      (e) => e.from === focusedNodeId || e.to === focusedNodeId,
    ).map((edge) => {
      const otherId = edge.from === focusedNodeId ? edge.to : edge.from;
      const otherChar = CHARACTERS.find((c) => c.id === otherId);
      return {
        id: otherId,
        name: otherChar?.name ?? otherId,
        role: otherChar?.role ?? '',
        label: edge.label,
        category: edge.category,
      };
    });
  }, [focusedNodeId]);

  return (
    <section id="relationships" className="scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-mono tracking-widest text-stone-500">
            03. 人物关系网 · 交互式星图
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-serif font-semibold text-stone-900">
            全员关系脉络图谱
          </h2>
        </div>
        <p className="text-sm text-stone-600 max-w-md leading-relaxed">
          点击图谱中任意人物节点可聚焦其一跳关系网；点击右侧面板中的“查阅完整档案”可展开详录。
        </p>
      </div>

      {/* Controls Toolbar */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] rounded-lg">
          {CLUSTER_TABS.map((tab) => {
            const active = clusterFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setClusterFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FBF9F5] text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Legend with text + line pattern (never color-only) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-600">
          {(Object.keys(EDGE_STYLE_MAP) as GraphEdge['category'][]).map((cat) => {
            const style = EDGE_STYLE_MAP[cat];
            return (
              <div key={cat} className="flex items-center gap-1.5 whitespace-nowrap">
                <svg width="20" height="8" aria-hidden="true">
                  <line
                    x1="0"
                    y1="4"
                    x2="20"
                    y2="4"
                    stroke={style.color}
                    strokeWidth="2"
                    strokeDasharray={style.dash}
                  />
                </svg>
                <span>{style.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Graph Canvas + Focus Inspector */}
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-8 bg-[#F7F4EE] border border-stone-200 rounded-lg p-4 overflow-x-auto">
          <div className="min-w-[780px]">
            <svg
              viewBox="0 0 1120 660"
              className="w-full h-auto select-none"
              role="img"
              aria-label="惊鸿人物关系图谱"
            >
              {/* Subtle archival grid lines */}
              <defs>
                <pattern
                  id="archival-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#E7E0D4"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="1120" height="660" fill="url(#archival-grid)" rx="6" />

              {/* Edges */}
              {GRAPH_EDGES.map((edge) => {
                const fromNode = GRAPH_NODES.find((n) => n.id === edge.from);
                const toNode = GRAPH_NODES.find((n) => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                const bothVisible =
                  visibleNodeIds.has(edge.from) && visibleNodeIds.has(edge.to);
                const isActive = activeEdgeKeys.has(`${edge.from}->${edge.to}`);
                const style = EDGE_STYLE_MAP[edge.category];
                const midX = (fromNode.x + toNode.x) / 2;
                const midY = (fromNode.y + toNode.y) / 2;

                const opacity = !bothVisible ? 0.08 : isActive ? 0.95 : 0.3;

                return (
                  <g
                    key={`${edge.from}-${edge.to}`}
                    style={{ opacity, transition: 'opacity 180ms ease' }}
                  >
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={style.color}
                      strokeWidth={isActive ? 2.4 : 1.3}
                      strokeDasharray={style.dash}
                    />
                    {isActive && (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <rect
                          x={-28}
                          y={-10}
                          width={56}
                          height={20}
                          rx={4}
                          fill="#FBF9F5"
                          stroke={style.color}
                          strokeWidth={0.9}
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="10.5"
                          fontWeight="500"
                          fill={style.color}
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {GRAPH_NODES.map((node) => {
                const isVisible = visibleNodeIds.has(node.id);
                const isFocused = node.id === focusedNodeId;
                const isConnected = activeNodeIds.has(node.id);
                const palette = REALM_FILL_MAP[node.realm];

                const opacity = !isVisible ? 0.15 : isConnected ? 1 : 0.45;
                const boxWidth = 104;
                const boxHeight = 44;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setFocusedNodeId(node.id)}
                    onDoubleClick={() => onSelectCharacter(node.id)}
                    style={{
                      opacity,
                      cursor: 'pointer',
                      transition: 'opacity 180ms ease',
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`聚焦人物 ${node.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setFocusedNodeId(node.id);
                      }
                    }}
                  >
                    {isFocused && (
                      <rect
                        x={-boxWidth / 2 - 4}
                        y={-boxHeight / 2 - 4}
                        width={boxWidth + 8}
                        height={boxHeight + 8}
                        rx={8}
                        fill="none"
                        stroke="#9A3412"
                        strokeWidth={1.5}
                        strokeDasharray="3 2"
                      />
                    )}
                    <rect
                      x={-boxWidth / 2}
                      y={-boxHeight / 2}
                      width={boxWidth}
                      height={boxHeight}
                      rx={6}
                      fill={isFocused ? '#1C1917' : palette.fill}
                      stroke={isFocused ? '#1C1917' : palette.stroke}
                      strokeWidth={isFocused ? 2 : 1.25}
                    />
                    <text
                      y={-5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="13.5"
                      fontWeight="600"
                      fontFamily="'Noto Serif SC', serif"
                      fill={isFocused ? '#FBF9F5' : palette.text}
                    >
                      {node.name}
                    </text>
                    <text
                      y={12}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9.5"
                      fill={isFocused ? '#D6CEBE' : '#57534E'}
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Panel: Focused Character Connection Inspector */}
        <aside className="xl:col-span-4 bg-[#F7F4EE] border border-stone-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-stone-200">
              <span className="font-mono text-xs tabular-nums text-stone-500">
                {focusedChar.code} · 图谱焦点
              </span>
              {focusedNodeId !== 'qi-tinglan' && (
                <button
                  type="button"
                  onClick={() => {
                    setFocusedNodeId('qi-tinglan');
                    setClusterFilter('all');
                  }}
                  className="inline-flex items-center gap-1 text-xs text-stone-600 hover:text-stone-900 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>重置焦点</span>
                </button>
              )}
            </div>

            <div className="mt-4">
              <div className="text-xs text-stone-500">
                {focusedChar.realm} · {focusedChar.faction}
                {focusedChar.age ? ` · ${focusedChar.age}岁` : ''}
              </div>
              <h3 className="mt-1 text-2xl font-serif font-semibold text-stone-900">
                {focusedChar.name}
              </h3>
              <p className="mt-1.5 text-sm text-stone-700">{focusedChar.role}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-200">
              <div className="flex items-baseline justify-between mb-3">
                <h4 className="text-xs font-medium tracking-wider text-stone-500">
                  图谱直连关系（点击切换焦点）
                </h4>
                <span className="font-mono text-xs tabular-nums text-stone-500">
                  {directConnections.length} 项
                </span>
              </div>

              {directConnections.length > 0 ? (
                <ul className="divide-y divide-stone-200/80 max-h-[300px] overflow-y-auto pr-1">
                  {directConnections.map((conn) => (
                    <li key={`${conn.id}-${conn.label}`} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setFocusedNodeId(conn.id)}
                        className="w-full text-left flex items-center justify-between gap-3 group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-stone-900 group-hover:text-[#9A3412] transition-colors">
                            {conn.name}
                          </span>
                          <p className="text-xs text-stone-500 truncate mt-0.5">
                            {conn.role}
                          </p>
                        </div>
                        <span
                          className="text-xs font-medium whitespace-nowrap shrink-0"
                          style={{ color: EDGE_STYLE_MAP[conn.category].color }}
                        >
                          {conn.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-stone-500 py-4">
                  该人物于原文中为独立条目，暂未与主图谱其他人物建立直接连线。
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-200">
            <button
              type="button"
              onClick={() => onSelectCharacter(focusedChar.id)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-stone-900 text-[#FBF9F5] rounded-md hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>查阅「{focusedChar.name}」完整档案</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
