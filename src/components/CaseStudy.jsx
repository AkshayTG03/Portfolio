const stats = [
  { value: '4,650+', label: 'Commits' },
  { value: '154', label: 'Rounds with written reports' },
  { value: '2,300+', label: 'Automated tests' },
  { value: '89', label: 'Before-and-after sheets approved' }
]

const gallery = [
  {
    src: '/images/wheel-ways-bus.webp',
    alt: 'A bus at a stop with the full driving screen: the run and passengers waiting, money and clock, speed and limit, sat-nav',
    width: 1200, height: 675,
    caption: 'A bus at a stop: who’s waiting, the clock and money, and the sat-nav’s next turn.'
  },
  {
    src: '/images/wheel-ways-suburb.webp',
    alt: 'A suburban street in Seaview with houses, gardens, pools and big shady trees',
    width: 1200, height: 675,
    caption: 'A street in Seaview: varied houses, pools and big shady gums.'
  },
  {
    src: '/images/wheel-ways-night.webp',
    alt: 'A city street at night lit by street lamps, with a zebra crossing and lane arrows',
    width: 1200, height: 675,
    caption: 'The city centre at night, under street lamps.'
  }
]

const roundSteps = [
  { title: 'Brief', body: 'The lead Claude Code session writes a brief for the round: what to change, why, and how it will be checked.' },
  { title: 'Build', body: 'It starts a separate session for the round. That session builds the change and runs the tests.' },
  { title: 'Prove', body: 'The session shoots before-and-after screenshots, checks them itself, and writes a report.' },
  { title: 'Review', body: 'The lead reviews the report and the screenshots, then merges.' },
  { title: 'Decide', body: 'I review the reports and sheets, and make the calls on anything that changes the plan.' }
]

const rules = [
  'Real sizes in metres: a lane is 3.5 m, a car 4.5 × 1.8 m.',
  'The same seed gives the same game, so any run can be replayed exactly.',
  'Game logic never references Godot, so the simulation can be tested on its own.',
  'Phones are supported from the start, not adapted later.',
  '“Scope cuts are decisions”: agents ask before dropping anything.'
]

const lessons = [
  {
    title: 'Write the rule down, with the reason',
    body: 'Long chats get summarised and details get lost. A rule only sticks when it lives in a file, with the date and the incident behind it, so every new session reads it the same way.'
  },
  {
    title: 'Ask for proof, not a summary',
    body: 'A report that says “done” is not the same as a screenshot that shows it. Every visual change now comes with a before-and-after sheet the agent has checked itself, and no agent takes another’s word for it.'
  },
  {
    title: 'Keep the lead out of the work',
    body: 'When the lead started fixing things itself, every other round sat waiting on it. A lead that only plans, reviews and asks keeps all the sessions moving.'
  }
]

const h2 = { fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.25rem' }
const para = { color: 'var(--grey)', lineHeight: 1.9, fontSize: '0.95rem', marginBottom: '1rem' }

function CaseStudy() {
  return (
    <main className="case-study">
      <section className="hero-bg case-hero" style={{ maxWidth: '100%', borderBottom: '1px solid var(--border)' }}>
        <div className="case-narrow">
          <a href="/#projects" className="case-back">← Back to projects</a>
          <p className="section-title">Case study · Wheel Ways</p>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Building a game with a <span style={{ color: 'var(--orange)' }}>team of AI agents</span>
          </h1>
          <p style={{ ...para, fontSize: '1.05rem', maxWidth: '640px' }}>
            Wheel Ways is a 2D top-down driving game built on a realistic traffic simulation. You earn licences
            and work up from deliveries to taxis, buses and trucks across fictional Australian cities. I build it
            by directing a team of Claude Code agents.
          </p>
        </div>
      </section>

      <section>
        <figure className="case-figure">
          <img
            src="/images/wheel-ways-city.webp"
            alt="Port James city centre from above: blocks of shops and offices, car parks and busy streets"
            width="1600"
            height="900"
          />
          <figcaption>Port James city centre: offices and shops, car parks and traffic on every street, all at true size. Version 0.15.0, 4 December.</figcaption>
        </figure>

        <h2 style={h2}>By the numbers <span className="case-since">since 17 Oct 2026</span></h2>
        <div className="case-stats">
          {stats.map(s => (
            <div key={s.label} className="case-stat">
              <p className="case-stat-value">{s.value}</p>
              <p className="case-stat-label">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="case-gallery">
          {gallery.map(g => (
            <figure key={g.src} className="case-figure">
              <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" decoding="async" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-title">The workflow</p>
        <h2 style={h2}>How a round works</h2>
        <ol className="case-steps">
          {roundSteps.map((step, i) => (
            <li key={step.title}>
              <span className="case-step-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.35rem' }}>{step.title}</h3>
                <p style={{ ...para, marginBottom: 0 }}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="case-callout">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>The lead doesn’t do the work itself</h3>
          <p style={{ ...para, marginBottom: 0 }}>
            Since 3 Dec, the lead session only plans, writes briefs, reviews, merges, keeps the task board up to
            date and asks me. Every fix, investigation or check goes to a session of its own.
          </p>
        </div>
      </section>

      <section style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-title">Guardrails</p>
        <h2 style={h2}>Rules, each dated when I set it</h2>
        <p style={para}>
          One rulebook (<code>CLAUDE.md</code>) holds every standing rule, with the date I gave it and the reason.
          Every session reads it before it writes code. A few of them:
        </p>
        <ul className="case-rules">
          {rules.map(r => <li key={r}>{r}</li>)}
        </ul>
      </section>

      <section style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-title">Proof, not claims</p>
        <h2 style={h2}>Every visual change comes with a sheet</h2>
        <p style={para}>
          A change to what the game draws isn’t done until the agent has shot before-and-after screenshots,
          looked at them itself, close up and at the player’s zoom, and listed any faults with their causes.
          It never accepts another agent’s screenshots on its word.
        </p>
        <figure className="case-figure narrow">
          <img
            src="/images/wheel-ways-sheet-482.webp"
            alt="Round 482 sheet: bus bays at two interchanges and a depot, before and after removing wrongly painted buses"
            width="1368"
            height="1256"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Round 482: flat “painted” buses removed from interchange and depot bays. Top row before, bottom row after, with the cause and the new test named underneath.</figcaption>
        </figure>
      </section>

      <section style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-title">Continuity</p>
        <h2 style={h2}>Memory across sessions</h2>
        <p style={para}>
          Agents forget, so nothing important lives only in a chat. The lead writes handover files, a fresh lead
          session starts each week from the newest one, and after a long chat is summarised it rereads the rule
          files before carrying on.
        </p>
      </section>

      <section style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-title">Takeaways</p>
        <h2 style={h2}>What I learned</h2>
        <div className="ai-grid">
          {lessons.map((l, i) => (
            <div key={l.title} className="case-lesson">
              <span className="case-step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0.5rem 0 0.75rem' }}>{l.title}</h3>
              <p style={{ ...para, marginBottom: 0, fontSize: '0.9rem' }}>{l.body}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/#projects" className="case-button">See all projects</a>
          <a href="/#contact" className="case-button secondary">Get in touch</a>
        </div>
      </section>
    </main>
  )
}

export default CaseStudy
