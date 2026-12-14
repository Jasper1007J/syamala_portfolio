import Image from "next/image";
import { profile } from "../data/portfolio";
import { detailsPortrait } from "../data/detailsPortrait";
import styles from "./Measurements.module.css";

export default function SkillsSection() {
  const { src, alt, canvas, portrait, callouts } = detailsPortrait;
  const [x, y, width, height] = portrait;

  return (
    <figure className={styles.profile} aria-label="Syamala’s physical details">
      <div className={styles.stage} style={{ aspectRatio: canvas.width / canvas.height }}>
        <div
          className={styles.portrait}
          style={{
            left: (x / canvas.width) * 100 + "%",
            top: (y / canvas.height) * 100 + "%",
            width: (width / canvas.width) * 100 + "%",
            height: (height / canvas.height) * 100 + "%",
          }}
        >
          <Image src={src} alt={alt} fill sizes="(max-width: 680px) 71vw, 453px" />
        </div>
        <svg className={styles.artwork} viewBox={`0 0 ${canvas.width} ${canvas.height}`} aria-hidden="true">
          <rect className={styles.frame} x="20" y="20" width="600" height="760" />
          <path className={styles.frame} d="M10 400H30 M610 400H630 M320 10V30 M320 770V790" />
          {callouts.map(({ key, line, region, inset }) => (
            <g key={key}>
              {line && <path d={line} />}
              {region && (
                <rect className={styles.region} x={region[0]} y={region[1]} width={region[2]} height={region[3]} />
              )}
              {region && inset && (
                <>
                  <svg
                    className={styles.inset}
                    x={inset[0]}
                    y={inset[1]}
                    width={inset[2]}
                    height={inset[3]}
                    viewBox={region.join(" ")}
                  >
                    <image href={src} x={x} y={y} width={width} height={height} />
                  </svg>
                  <rect x={inset[0]} y={inset[1]} width={inset[2]} height={inset[3]} />
                </>
              )}
            </g>
          ))}
        </svg>
        <dl className={styles.labels}>
          {callouts.map(({ key, label: [left, top] }) => (
            <div
              key={key}
              style={{
                left: (left / canvas.width) * 100 + "%",
                top: (top / canvas.height) * 100 + "%",
              }}
            >
              <dt>{key}</dt>
              <dd>{profile.measurements[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
