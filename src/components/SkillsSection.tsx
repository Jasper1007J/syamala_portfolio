import { profile as p } from "../data/portfolio";
export default function SkillsSection() {
  return (
    <dl>
      {Object.entries(p.measurements).map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
