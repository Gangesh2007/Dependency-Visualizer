import { useState, useCallback, useEffect, useMemo } from 'react';
import { 
  ReactFlow, 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  MarkerType,
  useReactFlow,
  ReactFlowProvider
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { Search } from 'lucide-react';
import NodeDrawer from './NodeDrawer';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 172;
const nodeHeight = 36;

const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      targetPosition: 'top',
      sourcePosition: 'bottom',
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};

const colors = {
  root: '#3B82F6', // Blue
  direct: '#22C55E', // Green
  transitive: '#64748B', // Gray
  cycle: '#EF4444', // Red
  highImpact: '#F97316' // Orange
};

function GraphFlow({ rawData }) {
  const { fitView, setCenter, getZoom } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedNode, setSelectedNode] = useState(null);

  // Initialize graph data
  useEffect(() => {
    if (!rawData) return;
    
    // Transform mock nodes to React Flow format
    const initialNodes = rawData.nodes.map(n => {
      // Check if it's in a cycle
      const isCycle = rawData.cycles.some(cycle => cycle.includes(n.id));
      const group = isCycle ? 'cycle' : n.group;
      
      return {
        id: n.id,
        data: { 
          label: n.id, 
          group: n.group,
          isCycle,
          incoming: rawData.edges.filter(e => e.to === n.id).length,
          outgoing: rawData.edges.filter(e => e.from === n.id).length,
        },
        style: {
          background: colors[group] || colors.transitive,
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '8px 12px',
          fontSize: '12px',
          fontWeight: 600,
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        }
      };
    });

    const initialEdges = rawData.edges.map(e => ({
      id: `${e.from}-${e.to}`,
      source: e.from,
      target: e.to,
      animated: true,
      style: { stroke: '#475569', strokeWidth: 2 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#475569',
      },
    }));

    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(initialNodes, initialEdges);
    
    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
    
    setTimeout(() => {
      fitView({ padding: 0.2, duration: 800 });
    }, 100);
  }, [rawData, setNodes, setEdges, fitView]);

  // Handle Search and Filter
  useEffect(() => {
    if (!rawData) return;

    setNodes(nds => nds.map(n => {
      const matchesSearch = search ? n.id.toLowerCase().includes(search.toLowerCase()) : true;
      const matchesFilter = filter === 'All' ? true : 
                            filter === 'Cycles' ? n.data.isCycle : 
                            n.data.group === filter.toLowerCase();

      const isVisible = matchesSearch && matchesFilter;
      const isHighlighted = search && n.id.toLowerCase() === search.toLowerCase();

      // If exact match in search, auto zoom to it
      if (isHighlighted) {
        setCenter(n.position.x + nodeWidth/2, n.position.y + nodeHeight/2, { zoom: 1.5, duration: 800 });
        setSelectedNode(n);
      }

      return {
        ...n,
        style: {
          ...n.style,
          opacity: isVisible ? 1 : 0.2,
          boxShadow: isHighlighted ? '0 0 0 4px rgba(59, 130, 246, 0.5)' : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        }
      };
    }));
  }, [search, filter, rawData, setCenter, setNodes]);

  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node);
    setCenter(node.position.x + nodeWidth/2, node.position.y + nodeHeight/2, { zoom: 1.5, duration: 800 });
  }, [setCenter]);

  const handleCenterNode = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      setCenter(node.position.x + nodeWidth/2, node.position.y + nodeHeight/2, { zoom: 1.5, duration: 800 });
    }
  };

  const filters = ['All', 'Root', 'Direct', 'Transitive', 'Cycles'];

  return (
    <div className="w-full h-full relative">
      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        
        {/* Search */}
        <div className="relative w-64 pointer-events-auto">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card/90 backdrop-blur border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 pointer-events-auto bg-card/90 backdrop-blur p-1 rounded-lg border border-slate-700">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                filter === f 
                  ? 'bg-accent-blue text-white' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        fitView
        className="bg-background"
        minZoom={0.1}
        maxZoom={4}
      >
        <Background color="#334155" gap={16} />
        <Controls />
        <MiniMap 
          nodeColor={n => n.style.background}
          maskColor="rgba(15, 23, 42, 0.7)"
        />
      </ReactFlow>

      <NodeDrawer 
        node={selectedNode} 
        isOpen={!!selectedNode} 
        onClose={() => setSelectedNode(null)} 
        onCenterNode={handleCenterNode}
      />
    </div>
  );
}

export default function GraphView({ rawData }) {
  return (
    <ReactFlowProvider>
      <GraphFlow rawData={rawData} />
    </ReactFlowProvider>
  );
}
