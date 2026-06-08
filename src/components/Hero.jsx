function Hero() {
  return (
    <section style={{
      backgroundColor: 'var(--orange)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '4px', color: 'white' }}>
        AKSHAY RAJASEKARAN
      </h1>
      <p style={{ fontSize: '1.2rem', marginTop: '1rem', color: 'rgba(255,255,255,0.85)' }}>
        Master's Student · Software Developer · Gamer
      </p>
      <a href="#about" style={{
        marginTop: '3rem',
        padding: '0.75rem 2rem',
        border: '2px solid white',
        color: 'white',
        textDecoration: 'none',
        fontWeight: 600,
        letterSpacing: '2px',
        transition: 'all 0.3s'
      }}>
        EXPLORE
      </a>
    </section>
  )
}

export default Hero