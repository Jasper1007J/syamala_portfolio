import { profile as p } from "../data/portfolio";
import SkillsSection from "./SkillsSection";
import styles from "./Measurements.module.css";
export default function ExperienceSection() {
  return (
    <section id="about">
      <div className="headline">
        <h2>
          Actor <small>&amp;</small> <span>Dancer</span>
        </h2>
      </div>
      <div className="rule">
        <span>01 / About</span>
        <span>
          {p.first} {p.last}
        </span>
      </div>
      <div className={`bio ${styles.aboutLayout}`}>
        <article>
          <h3>Acting</h3>
          <p>{p.bio[0]}</p>
        </article>
        <SkillsSection />
        <article>
          <h3>Dance</h3>
          <p>{p.bio[1]}</p>
          <a className="pill" href={p.pdf} download>
            Portfolio PDF ↓
          </a>
        </article>
      </div>
    </section>
  );
}
