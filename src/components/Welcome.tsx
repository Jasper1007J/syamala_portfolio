"use client";
import { useEffect, useState } from "react";
import { profile, intro } from "../data/portfolio";

export default function Welcome() {
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    const finish = () => setFinished(true);
    const keyboard = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") finish();
    };
    if (
      location.hash ||
      scrollY > 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      finish();
    window.addEventListener("keydown", keyboard);
    window.addEventListener("scroll", finish, { once: true });
    const timer = setTimeout(finish, 3200);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("scroll", finish);
    };
  }, []);
  if (finished) return null;
  return (
    <div className="welcome fixed inset-0 z-50 place-items-center text-center">
      <div aria-hidden="true" className="intro-copy">
        <div className="intro-kicker">{intro.kicker}</div>
        <div className="intro-name">
          {[...profile.first].map((letter, i) => (
            <span key={i} style={{ animationDelay: 120 + i * 65 + "ms" }}>
              {letter}
            </span>
          ))}
        </div>
        <div className="intro-sub">{profile.last}</div>
      </div>
      <button className="intro-skip" onClick={() => setFinished(true)}>
        {intro.skip} ↗
      </button>
    </div>
  );
}
