import type { ClinicalCase, NodeStatus, Report } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!response.ok) {
    throw new Error(await response.text());
  }
  return response.json();
}

export function createCase(payload: {
  chief_complaint: string;
  symptoms: string;
  vitals: string;
  labs: string;
  clinical_note: string;
}) {
  return request<ClinicalCase>("/cases", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function addEvidence(caseId: string, text: string) {
  return request<ClinicalCase>(`/cases/${caseId}/add-evidence`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export function expandNode(caseId: string, nodeId: string) {
  return request<ClinicalCase>(`/cases/${caseId}/expand-node/${nodeId}`, {
    method: "POST",
  });
}

export function editNode(
  caseId: string,
  nodeId: string,
  payload: { label?: string; status?: NodeStatus; clinician_note?: string },
) {
  return request<ClinicalCase>(`/cases/${caseId}/edit-node/${nodeId}`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteNode(caseId: string, nodeId: string) {
  return request<ClinicalCase>(`/cases/${caseId}/nodes/${nodeId}`, {
    method: "DELETE",
  });
}

export function generateReport(caseId: string) {
  return request<Report>(`/cases/${caseId}/generate-report`, {
    method: "POST",
  });
}
