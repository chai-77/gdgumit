import { useState } from 'react';
import logo from '../assets/logo.svg';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try {
      localStorage.setItem('gdg-theme', t);
    } catch (error) {
      console.warn('Unable to save the theme preference.', error);
    }
  };

  return (
    <header className="nav" id="nav">
      <a className="brand" href="#top">
        <img src={logo} alt="" width="40" height="20" />
        <span>GDG UMIT</span>
      </a>
      <nav
        id="menu"
        aria-label="Main"
        className={open ? 'open' : undefined}
        onClick={(e) => {
          if (e.target.tagName === 'A') setOpen(false);
        }}
      >
        <a href="#about">About</a>
        <a href="#crew">The Crew</a>
        <a href="#events">Events</a>
        <a href="#gallery">Gallery</a>
        <a href="#articles">Articles</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" id="theme" aria-label="Switch theme" onClick={toggleTheme}>
          <span className="sun">☀</span>
          <span className="moon">☾</span>
        </button>
        <a className="btn btn-sm" href="#join">Join us</a>
        <button
          className="icon-btn burger"
          id="burger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <i></i>
          <i></i>
        </button>
      </div>
    </header>
  );
}
