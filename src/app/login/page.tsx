"use client";

import { ArrowRight, GitBranch, LockKeyhole, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  function login() {
    window.localStorage.setItem("clinical-tree-auth", "true");
    router.replace("/");
  }

  return (
    <main className="login-shell">
      <section className="login-brand">
        <div className="brand-mark">
          <GitBranch size={26} />
        </div>
        <p className="eyebrow">Clinical Tree</p>
        <h1>Transparent clinical reasoning, mapped for review.</h1>
        <p className="login-copy">
          Convert patient case details into evidence-linked diagnostic paths that clinicians can
          expand, confirm, rule down, and audit.
        </p>
        <div className="login-points">
          <span>
            <ShieldCheck size={17} />
            Human-guided review
          </span>
          <span>
            <LockKeyhole size={17} />
            Traceable reasoning
          </span>
        </div>
      </section>

      <section className="login-panel" aria-label="Sign in">
        <div>
          <p className="eyebrow">Workspace Access</p>
          <h2>Enter Clinical Tree</h2>
          <p>No credentials required for this prototype.</p>
        </div>
        <button type="button" className="login-button" onClick={login}>
          Login to Workspace
          <ArrowRight size={18} />
        </button>
      </section>
    </main>
  );
}
