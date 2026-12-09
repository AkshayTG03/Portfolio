const practices = [
  {
    title: 'Directing AI agent teams',
    body: 'On Wheel Ways, one Claude Code session acts as the lead. It plans work in rounds, starts a separate agent session for each round, then reviews and merges the results, while I review the reports. The project has over 4,600 commits this way.'
  },
  {
    title: 'Rules and guardrails',
    body: 'I write rulebooks (CLAUDE.md / AGENTS.md) for the agents to follow. Agents have to prove their work with tests and before-and-after screenshots, and scope cuts come to me as decisions.'
  },
  {
    title: 'LLM pipelines',
    body: 'UPSCWiki’s AI pipeline gives each job (reading, writing, checking) to a different model family, so one model’s mistakes get caught by another, and it tracks how much each run costs.'
  }
]

function AI() {
  return (
    <section id="ai" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">How I Build With AI</p>
      <h2 className="section-heading">AI &amp; Agentic Workflows</h2>

      <div className="ai-grid">
        {practices.map((p, i) => (
          <div key={p.title} style={{
            padding: '1.75rem',
            backgroundColor: 'var(--card)',
            border: '1px solid var(--border)',
            borderTop: '2px solid var(--orange)'
          }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '2px' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0.5rem 0 1rem' }}>
              {p.title}
            </h3>
            <p style={{ color: 'var(--grey)', lineHeight: 1.8, fontSize: '0.9rem' }}>
              {p.body}
            </p>
          </div>
        ))}
      </div>

      <a href="/wheel-ways/" className="case-link">Read the Wheel Ways case study →</a>
    </section>
  )
}

export default AI
