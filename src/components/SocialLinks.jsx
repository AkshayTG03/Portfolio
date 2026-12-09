const icons = {
  github: (
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-1.97c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  email: (
    <path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.4l10 6.25L22 6.4V6H2Zm20 2.75-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75V18h20V8.75Z" />
  ),
  resume: (
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 2.5L17.5 8H14V4.5ZM12 18l-4-4h2.75v-4h2.5v4H16l-4 4Z" />
  )
}

const links = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/AkshayTG03', external: true },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/akshaytg/', external: true },
  { key: 'email', label: 'Email', href: 'mailto:akshaytg2003@gmail.com' },
  { key: 'resume', label: 'Résumé', href: '/Akshay_Rajasekaran_Resume.pdf', download: true }
]

function SocialLinks({ showLabels = false }) {
  return (
    <ul className={showLabels ? 'social-links with-labels' : 'social-links'}>
      {links.map(link => (
        <li key={link.key}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label}
            {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
            {...(link.download && { download: 'Akshay_Rajasekaran_Resume.pdf' })}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              {icons[link.key]}
            </svg>
            {showLabels && <span>{link.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
