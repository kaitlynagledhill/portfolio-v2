import type { Project } from "./projects";

type ProjectDetailProps = {
  project: Project;
};

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const { category, title, overview, role, highlights, tech, links, status } = project;

  const renderLink = (link: { label: string; href: string }) => (
    <a
      key={link.href}
      className="project-modal-link"
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {link.label}
    </a>
  );

  return (
    <div className="project-detail">
      <div className="project-detail-content">
        <div className="project-detail-copy">
          <p className="project-modal-category">{category}</p>

          <h2 id="project-modal-title">{title}</h2>

          <div className="project-modal-description">
            <h3>Overview</h3>
            <p>{overview}</p>

            <h3>My Role</h3>
            {role.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}

            {highlights && highlights.length > 0 && (
              <>
                <h3>{project.highlightsHeading ?? "Engineering"}</h3>
                {highlights.map((item) => (
                  <p key={item.title} className="project-modal-highlight">
                    <strong>{item.title}</strong> {item.text}
                  </p>
                ))}
              </>
            )}

            <div className="project-modal-tech">
              {tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            {status && <div className="project-modal-status">{status}</div>}

            {links && links.length === 1 && renderLink(links[0])}
            {links && links.length > 1 && (
              <div className="project-modal-links">{links.map(renderLink)}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
