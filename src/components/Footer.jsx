import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <a href="/#hero" className="navbar-logo">AR<span>.</span></a>
          <p className="footer-text">
            © {new Date().getFullYear()} Akshay Rajasekaran · Adelaide, Australia
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}

export default Footer
