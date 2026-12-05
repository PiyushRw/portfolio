'use client';
import { useEffect, useRef, useState } from 'react';

const links = ['Projects', 'Experience', 'About', 'Skills', 'Contact'];

export default function Navbar() {
  const [enhanced, setEnhanced] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => { setEnhanced(true); }, []);

  return (
    <nav
      className="shell site-nav"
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
      <a href="#hero" className="wordmark">PR<span aria-hidden="true"> / </span> Field Notes</a>
      <button
        ref={toggle}
        type="button"
        className="nav-toggle"
        onClick={() => setMenuOpen(open => !open)}
        aria-expanded={menuOpen}
        aria-controls="primary-links"
      >
        Menu <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
      </button>
      <div id="primary-links" className="nav-links" data-open={menuOpen || undefined}>
        {links.map(label => {
          const id = label.toLowerCase();
          return <a key={id} href={`#${id}`} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            document.getElementById(id)?.focus({ preventScroll: true });
            setMenuOpen(false);
          }}>{label}</a>;
        })}
      </div>
    </nav>
  );
}
