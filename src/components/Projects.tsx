import type { Project } from "../types/portfolio";

interface ProjectsProps {
  projects: Project[];
}

function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="panel reveal">
      <p className="eyebrow">프로젝트</p>
      <h2>대표 프로젝트</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-head">
              <h3>{project.title}</h3>
              <span>{project.period}</span>
            </div>
            <p>{project.summary}</p>
            <ul className="stack-list" aria-label={`${project.title} 기술 스택`}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <ul className="highlight-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                저장소 보기
              </a>
              {project.demoUrl ? (
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  데모 보기
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

