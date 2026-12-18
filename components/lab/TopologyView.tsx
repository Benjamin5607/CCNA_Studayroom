"use client";

import { useMemo } from "react";
import {
  Background,
  Controls,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useLabStore } from "@/lib/store/useLabStore";

function DeviceNode({ data }: NodeProps) {
  const selected = Boolean(data.selected);
  const isSwitch = data.deviceType === "switch";
  return (
    <div
      className={`min-w-[96px] rounded-xl px-3 py-2 text-center text-sm font-semibold shadow-sm ring-2 ${
        selected ? "bg-primary text-primary-foreground ring-primary" : "bg-paper text-foreground ring-foreground/15"
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-[#9a4e10]" />
      <p className="text-[10px] uppercase tracking-wide opacity-80">{isSwitch ? "Switch" : "Router"}</p>
      <p>{String(data.label)}</p>
      <Handle type="source" position={Position.Right} className="!bg-[#9a4e10]" />
    </div>
  );
}

const nodeTypes = { device: DeviceNode };

export function TopologyView() {
  const lab = useLabStore((s) => s.labs.find((l) => l.id === s.activeLabId));
  const activeDeviceId = useLabStore((s) => s.activeDeviceId);
  const selectDevice = useLabStore((s) => s.selectDevice);

  const { nodes, edges } = useMemo(() => {
    if (!lab) return { nodes: [] as Node[], edges: [] as Edge[] };
    const nodes: Node[] = lab.devices.map((d) => ({
      id: d.id,
      type: "device",
      position: d.position,
      data: { label: d.id, deviceType: d.type, selected: d.id === activeDeviceId },
    }));
    const edges: Edge[] = lab.links.map((link, index) => ({
      id: `e-${index}`,
      source: link.source,
      target: link.target,
      label: `${link.sourceInt.replace("GigabitEthernet", "Gi")} ↔ ${link.targetInt.replace("GigabitEthernet", "Gi")}`,
      style: { stroke: "#3f4a3a" },
      labelStyle: { fontSize: 10, fill: "#4b5563" },
    }));
    return { nodes, edges };
  }, [lab, activeDeviceId]);

  if (!lab) {
    return <div className="grid h-48 place-items-center rounded-xl bg-paper text-sm text-muted-foreground">No lab loaded</div>;
  }

  return (
    <div className="h-56 overflow-hidden rounded-xl bg-[#fffdf8] ring-1 ring-foreground/10 sm:h-64">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
          onNodeClick={(_, node) => selectDevice(node.id)}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
        >
          <Background gap={18} color="#e7e1d4" />
          <Controls showInteractive={false} />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
