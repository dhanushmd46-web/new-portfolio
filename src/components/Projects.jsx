import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
  {
    id: 'scholarship-portal',
    title: 'Scholarship Portal',
    role: 'Full-Stack Developer',
    status: 'Live',
    description: 'A secure, full-stack scholarship portal built to automate user registration, document verification, and merit-based application processing at scale.',
    highlights: [
      'Developed and deployed using React.js and FastAPI with zero data leakage in production',
      'Architected a high-performance back end with SQLite and RESTful APIs for efficient data management',
      'Integrated Git/GitHub for version control and deployed on Vercel/Render with high uptime',
      'Received strong user feedback on speed, reliability, and overall experience',
    ],
    stack: ['React.js', 'FastAPI', 'SQLite', 'RESTful APIs', 'Git', 'GitHub', 'Vercel', 'Render'],
    color: '#C8AC80',
    icon: '🏛️',
    githubUrl: 'https://github.com/dhanushmd46-web',
  },
  {
    id: 'vanyakulakshatriya-home',
    title: 'Vanyakulakshatriya Home',
    role: 'Full-Stack Developer',
    status: 'Live',
    description: 'A digital community platform engineered to centralize community news, budget allocations, and festival announcements while strengthening civic engagement.',
    highlights: [
      'Designed and developed a full community hub with React.js and FastAPI for real-time data',
      'Built interactive modules enabling authorized members to post updates and manage event calendars',
      'Used SQLite for efficient data persistence across community content and user roles',
      'Engineered with a focus on social unity, digital connectivity, and civic engagement',
    ],
    stack: ['React.js', 'FastAPI', 'SQLite', 'RESTful APIs', 'Git', 'GitHub', 'Vercel', 'Render'],
    color: '#B09060',
    icon: '🏡',
    githubUrl: 'https://github.com/dhanushmd46-web',
  },
]

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('project-card--visible') }),
      { threshold: 0.1 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="project-card" ref={cardRef} style={{ '--project-color': project.color }} id={`project-${project.id}`}>
      <div className="project-card__accent-line" />
      <div className="project-card__top">
        <div className="project-card__icon">{project.icon}</div>
        <div className="project-card__meta">
          <span className="project-card__status project-card__status--live">
            <span className="project-card__status-dot" />{project.status}
          </span>
          <span className="project-card__role">{project.role}</span>
        </div>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>
      <ul className="project-card__highlights">
        {project.highlights.map((h, i) => (
          <li key={i} className="project-card__highlight">
            <span className="project-card__bullet">→</span>{h}
          </li>
        ))}
      </ul>
      <div className="project-card__stack">
        {project.stack.map((tech, i) => <span className="tag" key={i}>{tech}</span>)}
      </div>
      <div className="project-card__actions">
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline project-card__btn" id={`project-github-${project.id}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
          View Code
        </a>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary project-card__btn" id={`project-live-${project.id}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Live Demo
        </a>
      </div>
      <div className="project-card__number">0{index + 1}</div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects__header">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="section-divider" />
          <p className="projects__subtitle">Production-deployed applications built with modern full-stack technologies, focused on performance, reliability, and real-world impact.</p>
        </div>
        <div className="projects__grid">
          {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>
      </div>
    </section>
  )
}
