import { useEffect, useRef } from 'react'
import './About.css'

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('about--visible')
      }),
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const highlights = [
    { icon: '🎓', title: 'Education', desc: 'B.Tech in Computer Science Engineering from Kuppam Engineering College' },
    { icon: '💻', title: 'Expertise', desc: 'Full-Stack development with React.js on the front end and FastAPI on the back end' },
    { icon: '🚀', title: 'Experience', desc: 'Deployed production-grade apps with zero data leakage and high uptime' },
    { icon: '🎯', title: 'Goal', desc: 'Seeking Full-Stack Engineer roles to build impactful, high-performance web applications' },
  ]

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__header">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="section-divider" />
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p className="about__paragraph">
              I'm <strong>Dhanush MD</strong>, a passionate Full-Stack Developer based in
              <strong> Kuppam, Andhra Pradesh</strong>. I love crafting digital experiences
              that are not only functional but truly elegant — from pixel-perfect UIs to
              bulletproof back-end architectures.
            </p>
            <p className="about__paragraph">
              My journey in software engineering is driven by a deep curiosity and a commitment
              to writing <strong>clean, maintainable code</strong>. I specialize in building
              RESTful APIs with FastAPI and creating dynamic interfaces with React.js, always
              prioritizing performance and user experience.
            </p>
            <p className="about__paragraph">
              When I'm not coding, I'm exploring new technologies, contributing to open-source
              projects, and continuously levelling up my skills to stay ahead in the ever-evolving
              world of web development.
            </p>

            <div className="about__info-grid">
              <div className="about__info-item">
                <span className="about__info-label">Phone</span>
                <a href="tel:7330812582" className="about__info-value">7330812582</a>
              </div>
              <div className="about__info-item">
                <span className="about__info-label">Email</span>
                <a href="mailto:dhanushmd46@gmail.com" className="about__info-value">dhanushmd46@gmail.com</a>
              </div>
              <div className="about__info-item">
                <span className="about__info-label">Location</span>
                <span className="about__info-value">Kuppam, Andhra Pradesh</span>
              </div>
              <div className="about__info-item">
                <span className="about__info-label">Availability</span>
                <span className="about__info-value about__info-value--available">Open to Work</span>
              </div>
            </div>

            <div className="about__actions">
              <a href="https://github.com/dhanushmd46-web" target="_blank" rel="noopener noreferrer" className="btn btn-primary" id="about-github-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
                GitHub Profile
              </a>
              <a href="https://linkedin.com/in/dhanush-md" target="_blank" rel="noopener noreferrer" className="btn btn-outline" id="about-linkedin-btn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div className="about__cards">
            {highlights.map((item, i) => (
              <div className="about__card card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="about__card-icon">{item.icon}</div>
                <div>
                  <h3 className="about__card-title">{item.title}</h3>
                  <p className="about__card-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
