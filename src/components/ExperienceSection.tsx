import Image from "next/image";
import { profile as p, photos } from "../data/portfolio";
import SkillsSection from "./SkillsSection";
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
      <div className="bio">
        <article>
          <h3>Acting</h3>
          <p>{p.bio[0]}</p>
        </article>
        <div className="poster">
          <strong>{p.first} T</strong>
          <Image
            width={1066}
            height={1600}
            loading="lazy"
            src="/images/14.webp"
            alt={photos[3].alt}
          />
        </div>
        <article>
          <h3>Dance</h3>
          <p>{p.bio[1]}</p>
          {/* <a className="pill" href={p.pdf} download>
            Portfolio PDF ↓
          </a> */}
        </article>
      </div>
      <SkillsSection />
    </section>
  );
}
