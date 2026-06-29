import { AlertTriangle, CheckCircle2, CircleDot, MinusCircle } from "lucide-react";
import { Handle, Position, type NodeProps } from "reactflow";

type NodeData = {
  label: string;
  nodeType: string;
  status: string;
  confidence: string;
  supportingCount: number;
  contradictingCount: number;
  missingCount: number;
};

const statusIcon = {
  active: CircleDot,
  expanded: CircleDot,
  clinician_confirmed: CheckCircle2,
  clinician_rejected: MinusCircle,
  ruled_down: MinusCircle,
  needs_more_evidence: AlertTriangle,
} as const;

export function ReasoningFlowNode({ data }: NodeProps<NodeData>) {
  const Icon = statusIcon[data.status as keyof typeof statusIcon] ?? CircleDot;
  const confidenceValue =
    data.confidence === "high" ? 88 : data.confidence === "medium" ? 58 : data.confidence === "low" ? 28 : 0;

  return (
    <div className={`flow-card status-${data.status}`}>
      <Handle type="target" position={Position.Left} />
      <div className="flow-card-header">
        <span>{data.nodeType.replace(/_/g, " ")}</span>
        <Icon size={15} />
      </div>
      <div className="flow-card-title">{data.label}</div>
      <div className="confidence-row">
        <span>{data.confidence} confidence</span>
        <div className="confidence-track">
          <div style={{ width: `${confidenceValue}%` }} />
        </div>
      </div>
      <div className="trace-row">
        <span>{data.supportingCount} support</span>
        <span>{data.contradictingCount} against</span>
        <span>{data.missingCount} missing</span>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
