function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: 'calc(var(--nav-height) + 3rem) 0 4rem',
      maxWidth: '100%',
      background: 'var(--black)',
      borderBottom: '1px solid var(--border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* big background text for depth */}
      <span style={{
        position: 'absolute',
        right: '-1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: 'clamp(8rem, 20vw, 18rem)',
        fontWeight: 900,
        color: 'rgba(232,98,42,0.04)',
        userSelect: 'none',
        letterSpacing: '-10px',
        lineHeight: 1
      }}>
        DEV
      </span>

      <div className="hero-inner" style={{ maxWidth: '900px', margin: '0 auto', width: '100%', position: 'relative' }}>
        <p style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '4px',
          color: 'var(--orange)',
          textTransform: 'uppercase',
          marginBottom: '1.5rem'
        }}>
          Based in Adelaide, Australia
        </p>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: '-1px',
          marginBottom: '1.5rem'
        }}>
          AKSHAY<br />
          <span style={{ color: 'var(--orange)' }}>RAJASEKARAN</span>
        </h1>

        <p style={{
          fontSize: '1rem',
          color: 'var(--grey)',
          maxWidth: '480px',
          lineHeight: 1.8,
          marginBottom: '3rem',
          fontWeight: 400
        }}>
          Master's student in IT at Adelaide University. 
          I build software, tinker with game dev, and spend too much 
          time watching motorsports and playing games.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" style={{
            padding: '0.85rem 2rem',
            backgroundColor: 'var(--orange)',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.75rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            transition: 'background 0.2s'
          }}
          onMouseEnter={e => e.target.style.backgroundColor = 'var(--orange-dark)'}
          onMouseLeave={e => e.target.style.backgroundColor = 'var(--orange)'}
          >
            View Projects
          </a>
          <a href="#contact" style={{
            padding: '0.85rem 2rem',
            border: '1px solid var(--border)',
            color: 'var(--grey)',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.75rem',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero