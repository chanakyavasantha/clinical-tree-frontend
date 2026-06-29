import { CheckCircle2, FileText, GitBranchPlus, Trash2, XCircle } from "lucide-react";
import type { ReasoningNode } from "../lib/types";

type Props = {
  node: ReasoningNode | null;
  onExpand: () => void;
  onReject: () => void;
  onConfirm: () => void;
  onDelete: () => void;
  onAddNote: (note: string) => void;
};

export function NodeDetails({
  node,
  onExpand,
  onReject,
  onConfirm,
  onDelete,
  onAddNote,
}: Props) {
  if (!node) {
    return (
      <aside className="panel right-panel muted-panel">
        <h2>Selected node</h2>
        <p>Select a tree node.</p>
      </aside>
    );
  }

  function submitNote(formData: FormData) {
    const text = String(formData.get("note") ?? "").trim();
    if (text) onAddNote(text);
  }

  return (
    <aside className="panel right-panel">
      <div className="node-title">
        <h2>{node.label}</h2>
        <span>{node.confidence}</span>
      </div>
      <p className={`status-pill status-${node.status}`}>{node.status.replace(/_/g, " ")}</p>

      <EvidenceList title="Supporting" items={node.supporting_evidence} />
      <EvidenceList title="Contradicting" items={node.contradicting_evidence} />
      <EvidenceList title="Missing" items={node.missing_evidence} />

      <div className="actions-grid">
        <button type="button" onClick={onExpand}>
          <GitBranchPlus size={17} />
          Expand Branch
        </button>
        <button type="button" onClick={onConfirm}>
          <CheckCircle2 size={17} />
          Confirm Path
        </button>
        <button type="button" onClick={onReject}>
          <XCircle size={17} />
          Rule Down Path
        </button>
        <button type="button" onClick={onDelete} disabled={node.node_id === "root"}>
          <Trash2 size={17} />
          Delete
        </button>
      </div>

      <form action={submitNote} className="stack note-form">
        <label>
          Clinician note
          <textarea name="note" placeholder="Add note for audit trail" />
        </label>
        <button type="submit">
          <FileText size={17} />
          Save Clinical Note
        </button>
      </form>

      {node.clinician_notes.length > 0 && (
        <div className="mini-section">
          <h3>Notes</h3>
          {node.clinician_notes.map((note) => (
            <p key={note.id}>{note.text}</p>
          ))}
        </div>
      )}
    </aside>
  );
}

function EvidenceList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mini-section">
      <h3>{title}</h3>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>None</p>
      )}
    </div>
  );
}
