import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import type { NodeMouseHandler } from "reactflow";
import { FileCheck2, GitBranch, LogOut } from "lucide-react";
import {
  addEvidence,
  createCase,
  deleteNode,
  editNode,
  expandNode,
  generateReport,
} from "./lib/api";
import { toFlow } from "./lib/treeLayout";
import type { ClinicalCase, ReasoningNode, Report } from "./lib/types";
import { CasePanel } from "./components/CasePanel";
import { NodeDetails } from "./components/NodeDetails";
import { ReasoningFlowNode } from "./components/ReasoningFlowNode";

function findNode(root: ReasoningNode, id: string): ReasoningNode | null {
  if (root.node_id === id) return root;
  for (const child of root.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

export default function App() {
  const router = useRouter();
  const [currentCase, setCurrentCase] = useState<ClinicalCase | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedNode =
    currentCase && selectedNodeId ? findNode(currentCase.root, selectedNodeId) : null;
  const flow = useMemo(
    () => (currentCase ? toFlow(currentCase.root) : { nodes: [], edges: [] }),
    [currentCase],
  );
  const nodeTypes = useMemo(() => ({ reasoningNode: ReasoningFlowNode }), []);

  async function run<T>(action: () => Promise<T>, onDone: (value: T) => void) {
    setError(null);
    try {
      onDone(await action());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Request failed");
    }
  }

  const onNodeClick: NodeMouseHandler = (_, node) => setSelectedNodeId(node.id);

  function logout() {
    window.localStorage.removeItem("clinical-tree-auth");
    router.replace("/login");
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="site-brand">
          <span>
            <GitBranch size={19} />
          </span>
          <div>
            <strong>Clinical Tree</strong>
            <p>Clinician-guided reasoning workspace</p>
          </div>
        </div>
        <button type="button" className="secondary-button" onClick={logout}>
          <LogOut size={16} />
          Logout
        </button>
      </header>

      <div className="app-shell">
        <CasePanel
          currentCase={currentCase}
          onCreate={(payload) =>
            run(() => createCase(payload), (created) => {
              setCurrentCase(created);
              setSelectedNodeId("root");
              setReport(null);
            })
          }
          onAddEvidence={(text) =>
            currentCase &&
            run(() => addEvidence(currentCase.case_id, text), (updated) => setCurrentCase(updated))
          }
        />

        <section className="workspace">
          <div className="toolbar">
            <div>
              <strong>{currentCase?.chief_complaint ?? "No case loaded"}</strong>
              <span>
                {currentCase
                  ? `${currentCase.evidence.length} evidence items mapped`
                  : "Awaiting clinical input"}
              </span>
            </div>
            <button
              type="button"
              disabled={!currentCase}
              onClick={() =>
                currentCase &&
                run(() => generateReport(currentCase.case_id), (generated) => setReport(generated))
              }
            >
              <FileCheck2 size={17} />
              Generate Audit Report
            </button>
          </div>

          {error && <div className="error-banner">{error}</div>}

          <div className="tree-surface">
            {currentCase ? (
              <ReactFlow
                nodes={flow.nodes}
                edges={flow.edges}
                nodeTypes={nodeTypes}
                onNodeClick={onNodeClick}
                fitView
                minZoom={0.35}
                maxZoom={1.4}
              >
                <Background />
                <MiniMap pannable zoomable />
                <Controls />
              </ReactFlow>
            ) : (
              <div className="empty-state">Map a case to visualize suggested reasoning paths.</div>
            )}
          </div>

          {report && (
            <section className="report-panel">
              <h2>Clinical review report</h2>
              <p>{report.summary}</p>
              <div className="report-grid">
                <ReportList title="Active" items={report.active_possibilities} />
                <ReportList title="Ruled down" items={report.ruled_down} />
                <ReportList title="Missing evidence" items={report.missing_evidence} />
              </div>
            </section>
          )}
        </section>

        <NodeDetails
          node={selectedNode}
          onExpand={() =>
            currentCase &&
            selectedNode &&
            run(() => expandNode(currentCase.case_id, selectedNode.node_id), (updated) =>
              setCurrentCase(updated),
            )
          }
          onReject={() =>
            currentCase &&
            selectedNode &&
            run(
              () =>
                editNode(currentCase.case_id, selectedNode.node_id, {
                  status: "clinician_rejected",
                }),
              (updated) => setCurrentCase(updated),
            )
          }
          onConfirm={() =>
            currentCase &&
            selectedNode &&
            run(
              () =>
                editNode(currentCase.case_id, selectedNode.node_id, {
                  status: "clinician_confirmed",
                }),
              (updated) => setCurrentCase(updated),
            )
          }
          onDelete={() =>
            currentCase &&
            selectedNode &&
            run(() => deleteNode(currentCase.case_id, selectedNode.node_id), (updated) => {
              setCurrentCase(updated);
              setSelectedNodeId("root");
            })
          }
          onAddNote={(note) =>
            currentCase &&
            selectedNode &&
            run(
              () =>
                editNode(currentCase.case_id, selectedNode.node_id, {
                  clinician_note: note,
                }),
              (updated) => setCurrentCase(updated),
            )
          }
        />
      </div>
    </main>
  );
}

function ReportList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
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
