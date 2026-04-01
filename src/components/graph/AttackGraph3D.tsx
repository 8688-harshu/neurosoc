import { useRef, useMemo, useEffect, useState } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { Shield } from 'lucide-react';
import { graphNodes, graphLinks } from '../../data/mockData';
import type { GraphNode, GraphLink } from '../../types';

// Type for graph data
interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export function AttackGraph3D() {
  const fgRef = useRef<any>(null);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [, setSelectedNode] = useState<GraphNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: rect.width,
          height: rect.height,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Process graph data
  const graphData: GraphData = useMemo(
    () => ({
      nodes: graphNodes.map((node) => ({
        ...node,
        val: node.compromised ? node.val! * 1.5 : node.val,
      })),
      links: graphLinks.map((link) => ({
        ...link,
        value: link.value || 1,
      })),
    }),
    []
  );

  // Setup bloom effect
  useEffect(() => {
    if (fgRef.current) {
      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(dimensions.width, dimensions.height),
        1.5,
        0.4,
        0.85
      );
      fgRef.current.postProcessingComposer().addPass(bloomPass);
    }
  }, [dimensions]);

  // Node geometry factory
  const getNodeGeometry = (node: GraphNode) => {
    const size = Math.max(4, (node.val || 10) * 0.8);
    const geometry = new THREE.SphereGeometry(size, 32, 32);
    return geometry;
  };

  // Node material factory
  const getNodeMaterial = (node: GraphNode) => {
    const isCompromised = node.compromised;
    const baseColor = isCompromised ? 0xff3b30 : node.color || 0x00d4ff;

    const material = new THREE.MeshPhongMaterial({
      color: baseColor,
      emissive: isCompromised ? 0xff0000 : 0x000000,
      emissiveIntensity: isCompromised ? 0.5 : 0.1,
      shininess: 100,
      transparent: true,
      opacity: 0.9,
    });

    return material;
  };

  // Link color based on type
  const getLinkColor = (link: GraphLink) => {
    const colorMap: Record<string, string> = {
      communication: 'rgba(0, 212, 255, 0.6)',
      auth: 'rgba(160, 198, 49, 0.6)',
      exploit: 'rgba(255, 59, 92, 0.6)',
      lateral: 'rgba(255, 140, 66, 0.6)',
      c2: 'rgba(255, 59, 92, 0.8)',
      download: 'rgba(170, 59, 255, 0.6)',
    };
    return colorMap[link.type] || 'rgba(255, 255, 255, 0.3)';
  };

  // Link width based on value
  const getLinkWidth = (link: GraphLink) => {
    return (link.value || 1) * 0.5;
  };

  // Handle node click
  const handleNodeClick = (node: GraphNode) => {
    setSelectedNode(node);
    if (fgRef.current) {
      // Aim at node from outside
      const distance = 200;
      const distRatio = 1 + distance / Math.hypot(node.x || 0, node.y || 0, node.z || 0);
      fgRef.current.cameraPosition(
        { x: (node.x || 0) * distRatio, y: (node.y || 0) * distRatio, z: (node.z || 0) * distRatio },
        node,
        1000
      );
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Graph Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-4 left-4 z-10 flex flex-col gap-2"
      >
        <div className="glass-panel p-3 rounded-[6px]">
          <h4 className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-2">
            Graph Controls
          </h4>
          <div className="flex gap-2">
            <button
              onClick={() => fgRef.current?.zoomToFit(1000)}
              className="btn-tactical text-xs"
            >
              Reset View
            </button>
            <button
              onClick={() => fgRef.current?.pauseAnimation()}
              className="btn-tactical text-xs"
            >
              Pause
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="glass-panel p-3 rounded-[6px] mt-2">
          <h4 className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-wider mb-2">
            Legend
          </h4>
          <div className="space-y-1.5">
            {[
              { color: '#00D4FF', label: 'Asset/Resource' },
              { color: '#A0C631', label: 'User Account' },
              { color: '#FF8C42', label: 'IP/Domain' },
              { color: '#FF3B5C', label: 'Compromised' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-[#A1A1AA]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Node Info Panel */}
      {hoveredNode && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute top-4 right-4 z-10 glass-panel p-4 rounded-[6px] max-w-xs"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: hoveredNode.color || '#00D4FF' }}
            />
            <h4 className="text-sm font-semibold text-[#F5F5F7]">{hoveredNode.label}</h4>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Type:</span>
              <span className="text-[#A1A1AA] capitalize">{hoveredNode.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Risk Score:</span>
              <span
                className={`font-mono ${
                  hoveredNode.riskScore && hoveredNode.riskScore > 7
                    ? 'text-[#FF3B5C]'
                    : 'text-[#A0C631]'
                }`}
              >
                {hoveredNode.riskScore || hoveredNode.val || 'N/A'}
              </span>
            </div>
            {hoveredNode.compromised && (
              <div className="mt-2 p-2 bg-[rgba(255,59,92,0.1)] border border-[rgba(255,59,92,0.3)] rounded">
                <div className="flex items-center gap-1 text-[#FF3B5C]">
                  <Shield className="w-3 h-3" />
                  <span className="font-semibold">Compromised</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* 3D Force Graph */}
      <ForceGraph3D
        ref={fgRef}
        graphData={graphData}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        nodeThreeObject={(node: any) => {
          const group = new THREE.Group();
          const geometry = getNodeGeometry(node as GraphNode);
          const material = getNodeMaterial(node as GraphNode);
          const mesh = new THREE.Mesh(geometry, material);
          group.add(mesh);

          // Add glow for compromised nodes
          if (node.compromised) {
            const glowGeometry = new THREE.SphereGeometry(
              (node.val || 10) * 1.2,
              32,
              32
            );
            const glowMaterial = new THREE.MeshBasicMaterial({
              color: 0xff3b30,
              transparent: true,
              opacity: 0.2,
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            group.add(glow);
          }

          return group;
        }}
        linkColor={getLinkColor}
        linkWidth={getLinkWidth}
        linkDirectionalArrowLength={6}
        linkDirectionalArrowRelPos={1}
        linkDirectionalParticles={2}
        linkDirectionalParticleSpeed={0.005}
        linkDirectionalParticleWidth={2}
        onNodeClick={handleNodeClick}
        onNodeHover={(node: any) => setHoveredNode(node || null)}
        nodeLabel={(node: any) => `<div style="color:#fff;padding:4px;background:rgba(0,0,0,0.8);border-radius:4px;">${node.label}</div>`}
        warmupTicks={100}
        cooldownTicks={50}
        d3VelocityDecay={0.02}
        d3AlphaDecay={0.02}
        d3AlphaMin={0.001}
      />
    </div>
  );
}
