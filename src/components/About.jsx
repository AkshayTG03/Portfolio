const interests = ['Software Development', 'Game Development', 'Motorsports', 'Competitive Gaming', 'DSA & Problem Solving']

function About() {
  return (
    <section id="about">
      <p className="section-title">Who I Am</p>
      <h2 className="section-heading">About Me</h2>

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <div>
          <p style={{ color: 'var(--grey)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
            I'm a software developer currently pursuing my Master's in Information Technology 
            (Computing & Innovation) at Adelaide University, with a background in 
            Electrical & Electronics Engineering from Amrita, India.
          </p>
          <p style={{ color: 'var(--grey)', lineHeight: 1.9 }}>
            I'm drawn to building things that work elegantly — whether that's a chess engine 
            with a proper AI, a productivity system, or just clean, readable code. Outside of 
            work I'm deep into motorsports and competitive gaming.
          </p>
        </div>

        <div>
          <p style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '3px',
            color: 'var(--orange)',
            textTransform: 'uppercase',
            marginBottom: '1.25rem'
          }}>
            Interests
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {interests.map(interest => (
              <div key={interest} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: 'var(--grey)',
                fontSize: '0.9rem'
              }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--orange)', flexShrink: 0 }} />
                {interest}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About