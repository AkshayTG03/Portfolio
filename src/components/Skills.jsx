const skillGroups = [
  {
    category: 'Languages',
    skills: ['Python', 'C#', 'C', 'Embedded C', 'JavaScript']
  },
  {
    category: 'Backend & Frameworks',
    skills: ['FastAPI', 'SQLite', 'RESTful APIs']
  },
  {
    category: 'Tools',
    skills: ['Git', 'Visual Studio', 'PyCharm', 'Unity', 'MATLAB', 'Vite', 'React']
  },
  {
    category: 'AI & Agents',
    skills: ['Claude Code', 'Multi-agent orchestration', 'Prompt & context engineering', 'MCP', 'Claude API', 'GitHub Actions CI']
  },
  {
    category: 'CS Fundamentals',
    skills: ['Data Structures & Algorithms', 'OOP', 'Computer Programming']
  }
]

function Skills() {
  return (
    <section id="skills" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">What I Work With</p>
      <h2 className="section-heading">Skills</h2>

      <div className="skills-grid">
        {skillGroups.map(group => (
          <div key={group.category} style={{
            padding: '1.75rem',
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)'
          }}>
            <p style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '3px',
              color: 'var(--orange)',
              textTransform: 'uppercase',
              marginBottom: '1.25rem'
            }}>
              {group.category}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {group.skills.map(skill => (
                <span key={skill} style={{
                  padding: '0.35rem 0.85rem',
                  border: '1px solid var(--border)',
                  color: 'var(--grey)',
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills