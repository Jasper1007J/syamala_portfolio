import { profile as p } from "../data/portfolio";
import "../app/globals.css"
export default function SkillsSection() {
  return (
    <dl>
      {Object.entries(p.measurements).map(([key, value]) => (
        <div key={key} className="skill">
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
