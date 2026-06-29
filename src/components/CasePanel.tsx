import { PlusCircle } from "lucide-react";
import type { ClinicalCase } from "../lib/types";

type Props = {
  currentCase: ClinicalCase | null;
  onCreate: (payload: {
    chief_complaint: string;
    symptoms: string;
    vitals: string;
    labs: string;
    clinical_note: string;
  }) => void;
  onAddEvidence: (text: string) => void;
};

export function CasePanel({ currentCase, onCreate, onAddEvidence }: Props) {
  function submitCase(formData: FormData) {
    onCreate({
      chief_complaint: String(formData.get("chief_complaint") ?? ""),
      symptoms: String(formData.get("symptoms") ?? ""),
      vitals: String(formData.get("vitals") ?? ""),
      labs: String(formData.get("labs") ?? ""),
      clinical_note: String(formData.get("clinical_note") ?? ""),
    });
  }

  function submitEvidence(formData: FormData) {
    const text = String(formData.get("evidence") ?? "").trim();
    if (text) onAddEvidence(text);
  }

  return (
    <aside className="panel left-panel">
      <div>
        <h1>ClinAudit Studio</h1>
        <p>Suggested clinical paths with evidence traceability.</p>
      </div>

      <form action={submitCase} className="stack">
        <label>
          Chief complaint
          <input
            name="chief_complaint"
            defaultValue="Chest pain and shortness of breath"
            required
          />
        </label>
        <label>
          Symptoms
          <textarea name="symptoms" defaultValue="Chest pain, shortness of breath" />
        </label>
        <label>
          Vitals
          <textarea name="vitals" defaultValue="BP 150/92, HR 104, SpO2 94%" />
        </label>
        <label>
          Labs
          <textarea name="labs" defaultValue="Troponin pending, glucose 210" />
        </label>
        <label>
          Clinical note
          <textarea name="clinical_note" defaultValue="Smoker with diabetes history." />
        </label>
        <button type="submit">
          <PlusCircle size={18} />
          Map Reasoning Paths
        </button>
      </form>

      {currentCase && (
        <form action={submitEvidence} className="stack evidence-box">
          <label>
            Add evidence
            <input name="evidence" placeholder="Troponin negative" />
          </label>
          <button type="submit">Apply Evidence</button>
        </form>
      )}

      {currentCase && (
        <section className="audit-section">
          <h2>Audit Trail</h2>
          <div className="audit-list">
            {currentCase.audit.map((event) => (
              <div className="audit-item" key={event.id}>
                <span>{new Date(event.created_at).toLocaleTimeString()}</span>
                <p>
                  <strong>{event.action.replace(/_/g, " ")}</strong>
                  {event.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </aside>
  );
}
