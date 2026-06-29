export type NodeStatus =
  | "active"
  | "expanded"
  | "clinician_confirmed"
  | "clinician_rejected"
  | "needs_more_evidence"
  | "ruled_down";

export type ReasoningNode = {
  node_id: string;
  parent_id?: string | null;
  label: string;
  type: "case" | "diagnostic_category" | "possibility";
  status: NodeStatus;
  supporting_evidence: string[];
  contradicting_evidence: string[];
  missing_evidence: string[];
  clinician_notes: { id: string; text: string; created_at: string }[];
  confidence: string;
  children: ReasoningNode[];
};

export type ClinicalCase = {
  case_id: string;
  chief_complaint: string;
  symptoms: string;
  vitals: string;
  labs: string;
  clinical_note: string;
  evidence: { id: string; text: string; source: string; created_at: string }[];
  root: ReasoningNode;
  audit: { id: string; action: string; detail: string; created_at: string }[];
};

export type Report = {
  case_id: string;
  summary: string;
  active_possibilities: string[];
  ruled_down: string[];
  missing_evidence: string[];
  clinician_edits: string[];
};

