"use client";
import { useEffect, useRef, useState } from "react";
import { links, instagram, profile as p } from "../data/portfolio";
export default function Navbar() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const sections = links.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    function track() {
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const active = sections
        .filter((s) => s && s.getBoundingClientRect().top < innerHeight * 0.38)
        .pop();
      setCurrent(bottom ? "contact" : active?.id || "");
      document.documentElement.style.setProperty(
        "--read",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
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
    <a
      aria-current={current === l.toLowerCase() ? "location" : undefined}
      key={l}
      href={"#" + l.toLowerCase()}
      onClick={() => setOpen(false)}
    >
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
      <nav aria-label="Portfolio" className="nav-items" style={{ listStyle: "none" }}>
        {items}
      </nav>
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
