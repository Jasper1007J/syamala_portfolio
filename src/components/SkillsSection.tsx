"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { profile } from "../data/portfolio";
import { detailsPortrait, type PortraitCallout } from "../data/detailsPortrait";
import styles from "./Measurements.module.css";

const { src, alt, canvas, portrait, portraitDepth, heightDepth, heightBracket } =
  detailsPortrait;
const callouts: PortraitCallout[] = detailsPortrait.callouts;
const [x, y, width, height] = portrait;
const motion = (depth: number) => ({ "--depth": depth }) as CSSProperties;
const position = (x: number, y: number) => ({
  left: (x / canvas.width) * 100 + "%",
  top: (y / canvas.height) * 100 + "%",
});

// Positions are percentages of the stage and keep the labels clear.
const particleLayers = [
  { depth: 0.12, tone: "distant", points: [[7, 26], [19, 34], [35, 17], [66, 9], [92, 39], [71, 59], [16, 68], [80, 95]] },
  { depth: 0.61, tone: "middle", points: [[5, 47], [30, 12], [69, 24], [95, 52], [15, 59], [83, 88]] },
  { depth: 1.32, tone: "near", points: [[27, 26], [72, 6], [90, 31], [26, 54], [67, 81]] },
] as const;

export default function SkillsSection() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const stage = element;

    const allowMotion = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const connectors = Array.from(stage.querySelectorAll<SVGLineElement>("line[data-callout]"))
      .map((line) => ({ line, callout: callouts[Number(line.dataset.callout)] }));
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    function paint(offsetX: number, offsetY: number) {
      stage.style.setProperty("--shift-x", `${offsetX}px`);
      stage.style.setProperty("--shift-y", `${offsetY}px`);
      stage.style.setProperty("--html-x", `${(offsetX / canvas.width) * 100}cqw`);
      stage.style.setProperty("--html-y", `${(offsetY / canvas.width) * 100}cqw`);

      for (const { line, callout } of connectors) {
        const { from, to } = callout.connector!;
        const sourceDepth = callout.key === "Height" ? heightDepth : portraitDepth;
        line.setAttribute("x1", String(from[0] + offsetX * callout.depth));
        line.setAttribute("y1", String(from[1] + offsetY * callout.depth));
        line.setAttribute("x2", String(to[0] + offsetX * sourceDepth));
        line.setAttribute("y2", String(to[1] + offsetY * sourceDepth));
      }
    }

    function tick() {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      const settled = Math.hypot(targetX - currentX, targetY - currentY) < 0.04;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }
      paint(currentX, currentY);
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      if (!allowMotion.matches || event.pointerType === "touch") return;
      const bounds = stage.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 20;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 16;
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function leave() {
      targetX = targetY = 0;
      if (!frame && (currentX || currentY)) frame = requestAnimationFrame(tick);
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = targetX = targetY = currentX = currentY = 0;
      paint(0, 0);
    }

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", leave);
    allowMotion.addEventListener("change", reset);
    return () => {
      reset();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", leave);
      allowMotion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <figure className={styles.profile} aria-label="Syamala’s physical details">
      <div className={styles.stage} ref={stageRef} style={{ aspectRatio: canvas.width / canvas.height }}>
        <div className={styles.particles} aria-hidden="true">
          {particleLayers.map(({ depth, tone, points }) => (
            <div className={`${styles.particleLayer} ${styles.layer} ${styles.htmlLayer}`}
              data-tone={tone} style={motion(depth)} key={tone}>
              {points.map(([left, top]) => (
                <span className={styles.particle} style={{ left: `${left}%`, top: `${top}%` }}
                  key={`${left}-${top}`} />
              ))}
            </div>
          ))}
        </div>
        <div
          className={`${styles.portrait} ${styles.layer} ${styles.htmlLayer}`}
          style={{
            ...position(x, y),
            width: (width / canvas.width) * 100 + "%",
            height: (height / canvas.height) * 100 + "%",
            ...motion(portraitDepth),
          }}
        >
          <Image src={src} alt={alt} fill sizes="(max-width: 1050px) 67vw, 500px" />
        </div>
        <svg className={styles.artwork} viewBox={`0 0 ${canvas.width} ${canvas.height}`} aria-hidden="true">
          <g aria-hidden="true">
            <path className={styles.layer} style={motion(heightDepth)} d={heightBracket} />
            {callouts.map(({ key, connector, region, inset, depth }, index) => (
              <g key={key}>
                {connector && (
                  <line data-callout={index} x1={connector.from[0]} y1={connector.from[1]}
                    x2={connector.to[0]} y2={connector.to[1]} />
                )}
                {region && (
                  <rect className={`${styles.layer} ${styles.region}`} style={motion(portraitDepth)}
                    x={region[0]} y={region[1]} width={region[2]} height={region[3]} />
                )}
                {region && inset && (
                  <g className={`${styles.layer} ${styles.crop}`} style={motion(depth)}>
                    <rect className={styles.cropBackdrop} x={inset[0]} y={inset[1]} width={inset[2]} height={inset[3]} />
                    <svg className={styles.inset} x={inset[0]} y={inset[1]} width={inset[2]} height={inset[3]}
                      style={{ width: inset[2], height: inset[3] }}
                      viewBox={region.join(" ")} preserveAspectRatio="xMidYMid slice">
                      <image href={src} x={x} y={y} width={width} height={height} />
                    </svg>
                    <rect x={inset[0]} y={inset[1]} width={inset[2]} height={inset[3]} />
                  </g>
                )}
              </g>
            ))}
          </g>
        </svg>
        <dl className={styles.labels}>
          {callouts.map(({ key, label, inset, depth }) => (
            <div className={`${styles.layer} ${styles.htmlLayer}`} key={key} style={{ ...position(...label), ...motion(inset ? depth + 0.08 : depth) }}>
              <dt>{key}:</dt>
              <dd>{profile.measurements[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
