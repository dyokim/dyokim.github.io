import type { SkillGroup } from "../types/portfolio";

interface SkillsProps {
  skillGroups: SkillGroup[];
}

function Skills({ skillGroups }: SkillsProps) {
  return (
    <section id="skills" className="panel reveal">
      <p className="eyebrow">기술</p>
      <h2>기술 스택</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.category} className="skill-card">
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;

