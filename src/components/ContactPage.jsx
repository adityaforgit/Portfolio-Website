import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, GitFork, BriefcaseBusiness, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Availability, ExternalLink, PageIntro } from './PortfolioUI';

const topics = [
  'Software internship or role',
  'Backend / Java / Spring Boot',
  'Full-stack web project',
  'Hackathon or IoT collaboration',
  'General inquiry',
];

const timelines = [
  'Immediate or flexible',
  'Summer or semester internship',
  'Short sprint (2–4 weeks)',
  'Long-term collaboration',
];

export default function ContactPage() {
  const [copyStatus, setCopyStatus] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Copy unavailable. You can select the address or open the email link.');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status.type === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const topic = data.get('topic');
    const note = data.get('message').trim();

    if (!name || !email || !note) {
      setStatus({ type: 'error', message: 'Enter your name, email, and message before sending.' });
      return;
    }

    setStatus({ type: 'sending', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'f26ef89a-66d2-400b-9f43-71dea092efc2',
          name,
          email,
          subject: `${topic} — ${name}`,
          from_name: 'Aditya Thakur Portfolio',
          message: [
            `Name: ${name}`,
            `Organization: ${data.get('organization').trim() || 'Not provided'}`,
            `Topic: ${topic}`,
            `Timeline: ${data.get('timeline')}`,
            '',
            note,
          ].join('\n'),
          botcheck: data.has('botcheck') ? 'spam' : '',
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission failed');
      form.reset();
      setStatus({ type: 'success', message: 'Message sent. Thanks for getting in touch.' });
    } catch {
      setStatus({ type: 'error', message: 'Your message couldn’t be sent. Try again or use the email link.' });
    }
  }

  return (
    <div className="shell page-section">
      <PageIntro label="Contact" title="Let’s talk">
        I’m interested in software internships, engineering projects, and hackathon collaborations.
      </PageIntro>
      <div className="contact-layout">
        <section className="contact-channels" aria-label="Direct contact">
          <Availability />
          <div className="channel-list">
            <div className="channel-email">
              <a href={`mailto:${PROFILE.email}`}><Mail size={21} aria-hidden="true" /><span>{PROFILE.email}</span></a>
              <button type="button" onClick={handleCopy} aria-label="Copy email address">
                {copyStatus === 'Email copied.' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              </button>
            </div>
            <a href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}><Phone size={21} aria-hidden="true" /><span>{PROFILE.phone}</span><ArrowUpRight size={17} aria-hidden="true" /></a>
            <ExternalLink href={PROFILE.linkedin}><BriefcaseBusiness size={21} aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
            <ExternalLink href={PROFILE.github}><GitFork size={21} aria-hidden="true" /><span>GitHub</span><ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
          <ExternalLink className="text-link" href={PROFILE.resumeUrl}>View résumé <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
        </section>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a message</h2>
          <div className="form-fields">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input type="email" name="email" autoComplete="email" required /></label>
            <label className="form-wide">Organization <span>(optional)</span><input name="organization" autoComplete="organization" /></label>
            <label>Topic<select name="topic">{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
            <label>Timeline<select name="timeline">{timelines.map((timeline) => <option key={timeline}>{timeline}</option>)}</select></label>
            <label className="form-wide">Message<textarea rows={5} name="message" required /></label>
          </div>
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
          <button type="submit" className="button button-primary" disabled={status.type === 'sending'}>
            {status.type === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          {status.message && <p className={`form-message ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>}
        </form>
      </div>
    </div>
  );
}
