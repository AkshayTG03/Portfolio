const projects = [
  {
    title: 'Chess Engine with AI',
    tech: ['Python', 'Pygame'],
    description: 'Single/multiplayer chess engine with complete rule implementation including castling, en passant, and promotion. AI opponent using Minimax with Alpha-Beta pruning at 8-ply depth (~200k positions/sec).',
    highlights: ['Alpha-Beta Pruning', 'FEN Import/Export', 'Piece-square tables']
  },
  {
    title: 'Aline — Productivity System',
    tech: ['Python', 'FastAPI', 'PySide6', 'SQLite'],
    description: 'Modular desktop productivity app with a three-layer architecture. Features tasks, events, calendars, finances, and note-taking with a RESTful CRUD API backend.',
    highlights: ['Modular Architecture', 'Desktop GUI', 'RESTful API']
  },
  {
    title: 'Aircraft Pitch Control & PID Optimisation',
    tech: ['MATLAB'],
    description: 'Simulated aircraft longitudinal pitch dynamics and benchmarked multiple PID optimisation techniques — Ziegler–Nichols, Genetic Algorithm, PSO, and Firefly Algorithm.',
    highlights: ['Genetic Algorithm', 'Particle Swarm Optimisation', 'Control Systems']
  }
]

function Projects() {
  return (
    <section id="projects" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">What I've Built</p>
      <h2 className="section-heading">Projects</h2>

      <div className="two-col" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {projects.map((project, i) => (
          <div key={project.title} style={{
            padding: '2rem',
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '2rem'
          }}>
            <div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: 'var(--orange)',
                letterSpacing: '2px'
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.5rem 0 1rem' }}>
                {project.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: 'var(--orange)',
                    border: '1px solid var(--orange)',
                    padding: '0.2rem 0.5rem',
                    letterSpacing: '1px'
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p style={{ color: 'var(--grey)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1rem' }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.highlights.map(h => (
                  <span key={h} style={{
                    fontSize: '0.7rem',
                    color: 'var(--grey)',
                    backgroundColor: 'var(--dark)',
                    padding: '0.25rem 0.6rem'
                  }}>
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects