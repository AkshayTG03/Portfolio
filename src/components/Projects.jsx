const projects = [
  {
    title: 'Wheel Ways',
    tech: ['C#', '.NET', 'Godot 4', 'xUnit'],
    description: 'A 2D top-down driving game built on a realistic traffic simulation. Cars follow and change lanes the way real drivers do, at real sizes in metres, and a run with the same seed plays out exactly the same every time. You earn licences and work up from deliveries to taxis, buses and trucks across a large world of fictional Australian cities that loads as you drive. Built for Mac, Windows and phones.',
    highlights: ['Realistic traffic simulation', 'Game logic kept separate from Godot', 'Built with AI agents'],
    image: { src: '/images/wheel-ways-driving.webp', alt: 'Wheel Ways driving screen: a delivery run on Highfield Road in Port James, with traffic, the speed limit, a job prompt and the sat-nav minimap', width: 1600, height: 900 },
    caseStudy: '/wheel-ways/',
    private: true
  },
  {
    title: 'DualLink Downloader',
    tech: ['C++17', 'Dear ImGui', 'libcurl', 'libtorrent'],
    description: 'Downloads files over Wi-Fi and Ethernet at the same time. It splits each file into 4 MB pieces across both connections, so the faster link does more of the work. Also supports torrents and has a browser extension.',
    role: 'Mac support, plus reviewing and merging pull requests.',
    credit: 'Built with Ashwanth Sivanandam and Inesh Murugan.',
    image: { src: '/images/duallink-downloads.webp', alt: 'DualLink Downloader: the Downloads screen with a live speed graph for Wi-Fi and Ethernet', width: 1200, height: 780 },
    private: true
  },
  {
    title: 'UPSCWiki',
    tech: ['Python', 'Web App', 'LLM Pipeline'],
    description: 'A connected study wiki for UPSC Civil Services aspirants. An AI pipeline turns source books into linked wiki pages.',
    role: 'I led the redesign of the reading experience, from the landing page to study, practice, flashcards and account pages, including the phone fixes and browser tests.',
    credit: 'Built with Harish Raju; not launched yet.',
    private: true
  },
  {
    title: 'RankMi',
    status: 'In progress',
    tech: ['React', 'Express', 'MongoDB'],
    description: 'One profile where you rank the movies, songs, books and games you love, instead of keeping lists on separate sites. Early stage: sign-up, login and profile API started.',
    private: true
  },
  {
    title: 'Chess Engine with AI',
    tech: ['Python', 'Pygame'],
    description: 'Single/multiplayer chess engine with complete rule implementation including castling, en passant, and promotion. AI opponent using Minimax with Alpha-Beta pruning at 8-ply depth (~200k positions/sec).',
    highlights: ['Alpha-Beta Pruning', 'FEN Import/Export', 'Piece-square tables'],
    code: 'https://github.com/AkshayTG03/Plexel-Chess-Engine'
  },
  {
    title: 'Aline — Productivity System',
    tech: ['Python', 'FastAPI', 'PySide6', 'SQLite'],
    description: 'Modular desktop productivity app with a three-layer architecture. Features tasks, events, calendars, finances, and note-taking with a RESTful CRUD API backend.',
    highlights: ['Modular Architecture', 'Desktop GUI', 'RESTful API'],
    code: 'https://github.com/AkshayTG03/Aline-Life-OS'
  },
  {
    title: 'Aircraft Pitch Control & PID Optimisation',
    tech: ['MATLAB'],
    description: 'Simulated aircraft longitudinal pitch dynamics and benchmarked multiple PID optimisation techniques — Ziegler–Nichols, Genetic Algorithm, PSO, and Firefly Algorithm.',
    highlights: ['Genetic Algorithm', 'Particle Swarm Optimisation', 'Control Systems']
  }
]

// Cards with a screenshot span the full row on wide screens. If the rest
// leave an odd one out, the last of them spans the full row too.
const plainCards = projects.filter(p => !p.image)
const lastPlain = plainCards.length % 2 === 1 ? plainCards[plainCards.length - 1] : null

function cardClass(project) {
  if (project.image) return 'project-card featured'
  if (project === lastPlain) return 'project-card span-full'
  return 'project-card'
}

function ProjectLinks({ project }) {
  if (!project.code && !project.live && !project.private && !project.caseStudy) return null
  return (
    <div className="project-links">
      {project.caseStudy && (
        <a href={project.caseStudy}>Case study →</a>
      )}
      {project.code && (
        <a href={project.code} target="_blank" rel="noopener noreferrer">Code ↗</a>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer">Live ↗</a>
      )}
      {project.private && !project.code && (
        <span>Private repo</span>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">What I've Built</p>
      <h2 className="section-heading">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <article key={project.title} className={cardClass(project)}>
            {project.image && (
              <img
                className="project-image"
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                decoding="async"
              />
            )}
            <div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: 'var(--orange)',
                letterSpacing: '2px'
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {project.status && <span className="project-status">{project.status}</span>}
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
              {project.role && (
                <p style={{ color: 'var(--white)', lineHeight: 1.8, fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                  <strong style={{ color: 'var(--orange)', fontWeight: 700 }}>My part: </strong>
                  {project.role}
                </p>
              )}
              {project.credit && (
                <p style={{ color: 'var(--grey)', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                  {project.credit}
                </p>
              )}
              {project.highlights && <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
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
              </div>}
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
