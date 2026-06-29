"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import App from "../App";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    if (window.localStorage.getItem("clinical-tree-auth") !== "true") {
      router.replace("/login");
    }
  }, [router]);

  return <App />;
}
