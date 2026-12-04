import Image from 'next/image';
import { certifications, experience, profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <div className="hero-content hero-enter">
          <div className="hero-tag">
            <span className="tag-dot" />
            {profile.title}
          </div>
          <h1 className="hero-title">
            {profile.name.split(' ')[0]}<br />
            <span className="outline-text">{profile.name.split(' ')[1]}</span>
          </h1>
          <p className="hero-subtitle">{profile.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Work</a>
            <a href="#contact" className="btn btn-ghost">Get in Touch</a>
            <a href="https://drive.google.com/file/d/1Vx0-i7y-32hnPZDpgleezvz_3EFo9gQT/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Resume
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{profile.details.cgpa.split(' / ')[0]}</span>
              <span className="stat-label">CGPA</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">{experience.length}</span>
              <span className="stat-label">Internships</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">{certifications.length}</span>
              <span className="stat-label">Certifications</span>
            </div>
          </div>
        </div>
        <div className="hero-photo">
          <div className="hero-photo-wrapper">
            <Image
              src="/profile.jpg"
              alt=""
              width={420}
              height={480}
              priority
              className="hero-photo-img"
            />
            <div className="hero-photo-glow" />
          </div>
        </div>
      </div>
      <div className="hero-grid-lines">
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
      </div>
      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
