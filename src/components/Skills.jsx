import { useEffect, useRef } from 'react'
import './Skills.css'

const skillCategories = [
  { label: 'Languages', icon: '{ }', skills: [{ name: 'Python', level: 85 }, { name: 'JavaScript', level: 75 }, { name: 'Java', level: 55 }] },
  { label: 'Front-End', icon: '◻', skills: [{ name: 'React.js', level: 88 }, { name: 'HTML5', level: 92 }, { name: 'CSS3', level: 85 }] },
  { label: 'Back-End', icon: '⚙', skills: [{ name: 'FastAPI', level: 85 }, { name: 'RESTful APIs', level: 82 }] },
  { label: 'Database', icon: '🗄', skills: [{ name: 'SQLite', level: 80 }] },
  { label: 'Tools & DevOps', icon: '🔧', skills: [{ name: 'Git & GitHub', level: 85 }, { name: 'Docker', level: 60 }, { name: 'VS Code', level: 92 }, { name: 'Vercel', level: 80 }, { name: 'Render', level: 78 }] },
]

const techBadges = ['Python','JavaScript','Java','React.js','FastAPI','SQLite','HTML5','CSS3','Git','GitHub','Docker','Vercel','Render','REST APIs','VS Code']

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('skills--visible') }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <div className="skills__bg-line" />
      <div className="container">
        <div className="skills__header">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <div className="section-divider" />
        </div>

        <div className="skills__layout">
          <div className="skills__bars">
            {skillCategories.map((cat, ci) => (
              <div className="skills__category" key={ci}>
                <div className="skills__cat-header">
                  <span className="skills__cat-icon">{cat.icon}</span>
                  <span className="skills__cat-label">{cat.label}</span>
                </div>
                <div className="skills__items">
                  {cat.skills.map((skill, si) => (
                    <div className="skills__item" key={si} style={{ animationDelay: `${(ci * 2 + si) * 0.08}s` }}>
                      <div className="skills__item-header">
                        <span className="skills__item-name">{skill.name}</span>
                        <span className="skills__item-percent">{skill.level}%</span>
                      </div>
                      <div className="skills__bar-track">
                        <div className="skills__bar-fill" style={{ '--target-width': `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="skills__right">
            <div className="skills__cloud-title">
              <p className="section-label">Tech Stack</p>
              <p className="skills__cloud-sub">Technologies I work with</p>
            </div>
            <div className="skills__cloud">
              {techBadges.map((tech, i) => (
                <span className="skills__tech-badge" key={i} style={{ animationDelay: `${i * 0.06}s` }}>{tech}</span>
              ))}
            </div>
            <div className="skills__fact-card">
              <div className="skills__fact-icon">⚡</div>
              <div>
                <p className="skills__fact-title">Always Learning</p>
                <p className="skills__fact-desc">Continuously expanding my skill set with modern frameworks, cloud services, and best practices in software engineering.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
