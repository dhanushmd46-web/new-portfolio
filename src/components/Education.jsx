import { useEffect, useRef } from 'react'
import './Education.css'

export default function Education() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('education--visible')
      }),
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="education section" id="education" ref={sectionRef}>
      <div className="education__bg" />
      <div className="container">
        <div className="education__header">
          <p className="section-label">Academic Background</p>
          <h2 className="section-title">My <span>Education</span></h2>
          <div className="section-divider" />
        </div>

        <div className="education__layout">
          {/* Timeline */}
          <div className="education__timeline">
            <div className="education__timeline-line" />
            <div className="education__entry">
              <div className="education__dot">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="education__content card">
                <div className="education__content-top">
                  <div className="education__badge">B.Tech</div>
                  <span className="education__year">2021 – 2025</span>
                </div>
                <h3 className="education__degree">Bachelor of Technology</h3>
                <p className="education__field">Computer Science Engineering</p>
                <div className="education__institution">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                  Kuppam Engineering College, Kuppam
                </div>
                <div className="education__tags">
                  <span className="tag">Computer Science</span>
                  <span className="tag">Engineering</span>
                  <span className="tag">Full-Stack Dev</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: objective + competencies */}
          <div className="education__right">
            <div className="education__objective card">
              <div className="education__obj-header">
                <div className="education__obj-icon">🎯</div>
                <h3 className="education__obj-title">Career Objective</h3>
              </div>
              <p className="education__obj-text">
                B.Tech graduate in Computer Science Engineering seeking a
                <strong> Full-Stack Engineer role</strong>. Skilled in building responsive
                front-end interfaces and scalable back-end systems using React.js, FastAPI,
                and SQLite. Experienced in writing clean, maintainable code, optimizing
                database performance, and following agile practices. Looking to contribute
                to <strong>high-impact web applications</strong> while continuing to grow as a developer.
              </p>
            </div>

            <div className="education__focus-areas">
              <p className="education__focus-title">Core Competencies</p>
              <div className="education__focus-grid">
                {[
                  { icon: '🌐', label: 'Web Development' },
                  { icon: '🔌', label: 'API Design' },
                  { icon: '🗄️', label: 'Database Management' },
                  { icon: '🚀', label: 'Cloud Deployment' },
                  { icon: '📱', label: 'Responsive UI' },
                  { icon: '🔒', label: 'Secure Coding' },
                ].map((item, i) => (
                  <div className="education__focus-item" key={i}>
                    <span className="education__focus-icon">{item.icon}</span>
                    <span className="education__focus-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
