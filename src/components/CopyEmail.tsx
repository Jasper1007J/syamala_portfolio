"use client";
import { useState, useEffect } from "react";
import { profile } from "../data/portfolio";

export default function CopyEmail() {
  const [status, set] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => set(""), 2600);
      return () => clearTimeout(timer);
    }
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      set("Copied");
    } catch {
      const a = document.querySelector("address a");
      if (a) window.getSelection()?.selectAllChildren(a);
      set("Select & copy");
    }
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {status || "Copy email"}
    </button>
  );
}
