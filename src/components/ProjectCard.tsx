import { two, type Group } from "../data/portfolio";
export default function ProjectCard({
  group: [category, entries],
  i,
}: {
  group: Group;
  i: number;
}) {
  return (
    <details id={"credit-" + i} key={category} open={i === 0}>
      <summary>
        <small>{two(i + 1)}</small>
        {category}
      </summary>
      <ul>
        {entries.map(([title, detail]) => (
          <li key={title}>
            {title}
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
