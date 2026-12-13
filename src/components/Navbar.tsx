"use client";
import { useEffect, useRef, useState } from "react";
import { links, instagram, profile as p } from "../data/portfolio";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  const items = links.map((l) => (
    <a key={l} href={"#" + l.toLowerCase()} onClick={() => setOpen(false)}>
      {l}
    </a>
  ));
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        {p.first}
        <i className="star" aria-hidden="true" />
        {p.last}
      </a>
      <nav aria-label="Portfolio">{items}</nav>
      <div className="actions">
        <a href={instagram} aria-label="Instagram">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17" cy="7" r=".6" />
          </svg>
        </a>
        <a href={"mailto:" + p.email} aria-label="Email Syamala">
          <svg viewBox="0 0 24 24">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
        <button
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
      <nav id="menu" hidden={!open} aria-label="Quick links">
        {items}
        <a href={p.pdf} download>
          Download PDF ↓
        </a>
      </nav>
    </header>
  );
}
