import Image from 'next/image';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { certifications, experience, profile, skills } from './data/portfolio';

const resume = 'https://drive.google.com/file/d/1Vx0-i7y-32hnPZDpgleezvz_3EFo9gQT/view?usp=sharing';

export default function Home() {
  const { name, title, details } = profile;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header"><Navbar /></header>
      <main className="shell" id="main-content" tabIndex={-1}>
        <section className="masthead" id="hero" tabIndex={-1} aria-labelledby="masthead-title">
          <div>
            <p className="eyebrow edition"><span aria-hidden="true">✳</span> Applied AI / ML portfolio</p>
            <h1 id="masthead-title">Engineering<br /><em>Field Notes</em></h1>
          </div>
          <div className="byline">
            <p className="eyebrow">Written by</p>
            <p className="byline-name">{name}</p>
            <p className="byline-role">{title}</p>
            <p className="byline-summary">I build tools for searching documents, organizing files, and detecting anomalies in network traffic.</p>
            <div className="inline-links">
              <a href={resume}>Résumé <span aria-hidden="true">↗</span></a>
              <a href="#contact">Get in touch <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <Projects />

        <section className="editorial-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
          <div className="section-label">
            <p className="eyebrow">02 / Candidate record</p>
            <h2 id="experience-title">Experience</h2>
          </div>
          <div>
            {experience.map(job => (
              <article className="career-entry" key={job.company}>
                <p className="eyebrow muted">{job.period} · {job.type}</p>
                <h3>{job.role} <span>· {job.company}</span></h3>
                <p>{job.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="editorial-section" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="section-label">
            <p className="eyebrow">03 / Candidate record</p>
            <h2 id="about-title">About</h2>
            <Image className="profile-art" src="/profile.jpg" alt="" width={132} height={132} />
          </div>
          <div className="candidate-details">
            <div id="education" tabIndex={-1}>
              <h3>Education</h3>
              <p>{details.university} · {details.degree}</p>
              <p className="muted">Expected {details.graduation} · CGPA <strong>{details.cgpa}</strong> · {details.location}</p>
            </div>
            <div id="skills" tabIndex={-1}>
              <h3>Technical skills</h3>
              <p>{skills.join(', ')}</p>
            </div>
            <div id="certifications" tabIndex={-1}>
              <h3>Certifications</h3>
              <ul>{certifications.map(cert => <li key={cert}>{cert}</li>)}</ul>
            </div>
            <a className="text-link" href={resume}>View full résumé <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="shell site-footer">
        <p>{name} / Engineering Field Notes</p>
        <a href="#hero">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}