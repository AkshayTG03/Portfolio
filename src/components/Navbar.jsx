import { useState } from 'react'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#ai', label: 'AI' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' }
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main">
        <a href="/#hero" className="navbar-logo" onClick={() => setOpen(false)}>
          AR<span>.</span>
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navbar-links"
          onClick={() => setOpen(o => !o)}
        >
          <span className={open ? 'bar open' : 'bar'} />
        </button>

        <ul id="navbar-links" className={open ? 'navbar-links open' : 'navbar-links'}>
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
