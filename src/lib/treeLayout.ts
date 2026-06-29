import type { Edge, Node } from "reactflow";
import type { ReasoningNode } from "./types";

type FlowNodeData = {
  label: string;
  nodeType: string;
  status: string;
  confidence: string;
  supportingCount: number;
  contradictingCount: number;
  missingCount: number;
};

export function toFlow(root: ReasoningNode): {
  nodes: Node<FlowNodeData>[];
  edges: Edge[];
} {
  const nodes: Node<FlowNodeData>[] = [];
  const edges: Edge[] = [];
  const levels = new Map<number, ReasoningNode[]>();

  function walk(node: ReasoningNode, depth: number) {
    levels.set(depth, [...(levels.get(depth) ?? []), node]);
    node.children.forEach((child) => {
      edges.push({
        id: `${node.node_id}-${child.node_id}`,
        source: node.node_id,
        target: child.node_id,
        type: "smoothstep",
      });
      walk(child, depth + 1);
    });
  }

  walk(root, 0);

  for (const [depth, levelNodes] of levels.entries()) {
    levelNodes.forEach((node, index) => {
      nodes.push({
        id: node.node_id,
        type: "reasoningNode",
        position: {
          x: depth * 320,
          y: index * 150 - ((levelNodes.length - 1) * 150) / 2,
        },
        data: {
          label: node.label,
          nodeType: node.type,
          status: node.status,
          confidence: node.confidence,
          supportingCount: node.supporting_evidence.length,
          contradictingCount: node.contradicting_evidence.length,
          missingCount: node.missing_evidence.length,
        },
        className: `reasoning-node status-${node.status}`,
      });
    });
  }

  return { nodes, edges };
}
