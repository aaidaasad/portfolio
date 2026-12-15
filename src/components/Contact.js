import { useState } from 'react';
import { Controller, EnvelopeFill, Linkedin } from 'react-bootstrap-icons';
import { site } from '../data/site';

export function Contact() {
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact__grid">
        <div>
          <h2>Get in touch</h2>
          <p className="lead">Contact me for further information, commissions, collaborations, or simply to say hello.</p>
          <ul className="contact__links">
            <li><a href={`mailto:${site.email}`}><EnvelopeFill /><span>Email</span><b>{site.email}</b></a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin /><span>LinkedIn</span><b>in/aaidaasad</b></a></li>
            <li><a href={site.itch} target="_blank" rel="noreferrer"><Controller /><span>itch.io</span><b>aaidaasad.itch.io</b></a></li>
          </ul>
        </div>
        <form onSubmit={submit} action={site.formEndpoint} method="POST">
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="wide">Subject (optional)<input name="subject" /></label>
          <label className="wide">Message<textarea name="message" rows="5" required /></label>
          <button type="submit" className="btn btn--light" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p role="status">
            {status === 'sent' && 'Message sent. I’ll get back to you by email.'}
            {status === 'failed' && <>The message didn’t send. Try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
          </p>
        </form>
      </div>
    </section>
  );
}
