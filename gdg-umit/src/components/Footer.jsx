import logo from '../assets/logo.svg';
import loadData from '../data';

const site = loadData('site', { socialLinks: [] });

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand" href="#top">
          <img src={logo} alt="" width="40" height="20" />
          <span>GDG UMIT</span>
        </a>
        <p>Google Developer Group on Campus.</p>
      </div>
      <nav aria-label="Footer">
        <a href="#about">About</a>
        <a href="#crew">The Crew</a>
        <a href="#events">Events</a>
        <a href="#articles">Articles</a>
        <a href="#faq">FAQ</a>
      </nav>
      <nav aria-label="Social">
        {site.socialLinks.map((link) => <a href={link.url} key={link.label}>{link.label}</a>)}
      </nav>
      <small>© <span id="yr">{new Date().getFullYear()}</span> GDG UMIT. All rights reserved.</small>
    </footer>
  );
}
