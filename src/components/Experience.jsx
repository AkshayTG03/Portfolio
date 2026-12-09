const timeline = [
  {
    when: '2025 – Present',
    title: 'Master of Information Technology (Computing & Innovation)',
    where: 'Adelaide University',
    detail: 'GPA 6/7'
  },
  {
    when: 'Summer 2025–26',
    title: 'Ravi’s Study Program',
    where: 'Data structures & algorithms',
    detail: 'Intensive DSA study, 150+ LeetCode problems, and contests on LeetCode, Codeforces and RSPxACPC.'
  },
  {
    when: '2021 – 2025',
    title: 'B.Tech, Electrical & Electronics Engineering',
    where: 'Amrita School of Engineering, Coimbatore',
    detail: 'CGPA 8/10'
  },
  {
    when: 'Alongside',
    title: 'Esports & content creation',
    where: 'Valorant · Rocket League · YouTube',
    detail: 'Winner of several Valorant and Rocket League tournaments, with cash prizes and MVP awards. Grew a YouTube channel to 4,000+ subscribers.'
  }
]

function Experience() {
  return (
    <section id="experience" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">Where I’ve Been</p>
      <h2 className="section-heading">Experience &amp; Education</h2>

      <ol className="timeline">
        {timeline.map(item => (
          <li key={item.title} className="timeline-item">
            <p className="timeline-when">{item.when}</p>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--orange)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.6rem' }}>{item.where}</p>
              <p style={{ color: 'var(--grey)', fontSize: '0.9rem', lineHeight: 1.8 }}>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
