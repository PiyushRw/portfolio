'use client';
import { useState } from 'react';
import { profile } from '../data/portfolio';
import { contactLimits, validateContact } from '../data/contact';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [invalidField, setInvalidField] = useState(null);
  const { email, phone, linkedin, github } = profile.contact;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    const { fields, error, field } = validateContact(form);
    if (error) {
      setInvalidField(field);
      setStatus('error');
      setStatusMsg(error);
      e.currentTarget.elements.namedItem(field)?.focus();
      return;
    }
    setInvalidField(null);
    setStatus('loading');
    setStatusMsg('Sending your message…');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields)
      });
      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setStatusMsg(data.message || 'Message sent successfully!');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMsg(data.error || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setStatusMsg('Network error. Please try again.');
    }
  };

  function fieldProps(id) {
    return {
      id,
      required: true,
      maxLength: contactLimits[id],
      value: form[id],
      'aria-invalid': invalidField === id || undefined,
      'aria-describedby': [id === 'message' && 'message-limit', invalidField === id && 'contact-status'].filter(Boolean).join(' ') || undefined,
      onChange: event => {
        setForm({ ...form, [id]: event.target.value });
        if (invalidField === id) {
          setInvalidField(null);
          setStatus(null);
          setStatusMsg('');
        }
      },
    };
  }

  return (
    <section className="editorial-section contact-grid" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="section-label">
        <p className="eyebrow">04 / Correspondence</p>
        <h2 id="contact-title">Contact</h2>
        <p>For roles or project collaborations, send a message or reach me directly.</p>
        <div className="contact-links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phone}`}>{phone}</a>
          <div className="inline-links">
            <a href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <div>
        <noscript>
          <style>{'.contact-form { display: none; }'}</style>
          <p className="muted">The form requires JavaScript. Use the email link to get in touch.</p>
        </noscript>
        <form className="contact-form" method="post" onSubmit={handleSubmit}>
          <div className="form-identity">
            <div>
              <label htmlFor="name">Name</label>
              <input type="text" autoComplete="name" {...fieldProps('name')} />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input type="email" autoComplete="email" {...fieldProps('email')} />
            </div>
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea {...fieldProps('message')} />
            <p className="form-hint" id="message-limit">Up to {contactLimits.message.toLocaleString('en-IN')} characters.</p>
          </div>
          <button type="submit" className="form-submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending…' : 'Send Message'}
          </button>
          <p id="contact-status" role="status" className="form-status" data-state={status || undefined}>{statusMsg}</p>
        </form>
      </div>
    </section>
  );
}
