'use client';
import { useEffect, useRef, useState } from 'react';

const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

export default function Navbar() {
  const [enhanced, setEnhanced] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    setEnhanced(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      aria-label="Main navigation"
      data-enhanced={enhanced || undefined}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !menuOpen) return;
        setMenuOpen(false);
        toggle.current.focus();
      }}
    >
      <a href="#hero" className="nav-logo" aria-label="Piyush Rawat, home">PR<span className="accent" aria-hidden="true">.</span></a>
      <button
        ref={toggle}
        type="button"
        className={`nav-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="primary-links"
      >
        <span /><span /><span />
      </button>
      <div id="primary-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map(label => {
          const id = label.toLowerCase();
          return <a key={id} className="nav-link" href={`#${id}`} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            document.getElementById(id)?.focus({ preventScroll: true });
            setMenuOpen(false);
          }}>{label}</a>;
        })}
      </div>
    </nav>
  );
}
