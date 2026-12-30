import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Section, { SocialLinks } from './common/SectionHeader';
import { contactEmail, cvUrl, location, socials } from '../data/portfolio';
import { Icons } from '../utils/icons';

const PaperPlane = Icons.paperPlane;

const initialForm = {
  name: '',
  email: '',
  message: '',
};

const statusMessages = {
  invalid: 'Enter your name and a message. Spaces alone are not valid.',
  sent: 'Message sent. Thank you for getting in touch.',
  mailto: 'This form cannot send directly. Use the email link below and press Send in your email app.',
  error: 'Message not sent. Please email me directly.',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  function updateField(event) {
    setStatus('idle');
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    try {
      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            source: 'Bimun Acharya Portfolio',
          }),
        });

        if (!response.ok) throw new Error('Formspree request failed');
      } else if (serviceId && templateId && publicKey) {
        await emailjs.send(serviceId, templateId, form, { publicKey });
      } else {
        setStatus('mailto');
        return;
      }

      setStatus('sent');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  }

  const mail = 'mailto:' + (import.meta.env.VITE_CONTACT_EMAIL || contactEmail);
  const draft = mail + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + form.name)
    + '&body=' + encodeURIComponent(form.message + '\n\nFrom: ' + form.name + ' <' + form.email + '>');
  return <Section id="contact" title="Let's Connect" description="I'm interested in professional opportunities, enterprise technology, software development, banking automation and technical collaboration.">
    <div className="cards">
      <div className="contact-links">
        <h3>Bimun Acharya</h3>
        <p>{location}</p>
        <a href={'mailto:'+contactEmail}>{contactEmail}</a>
        <SocialLinks links={socials} />
        <a className="outline-button" download href={cvUrl}><Icons.download />Download CV</a>
      </div>
      <form className="card" onSubmit={handleSubmit}>
        <fieldset disabled={status === 'sending'}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field-label">
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  required
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label className="field-label">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="field-label mt-5">
              <span>Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                required
                rows={5}
                placeholder="Tell me about the project, role, or technical challenge..."
              />
            </label>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button className="purple-button" type="submit" disabled={status === 'sending'}>
                <PaperPlane />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              <p role="status" aria-live="polite">
                {statusMessages[status] || null}
                {status === 'mailto' && <a className="block" href={draft}>Open email draft</a>}
              </p>
            </div>
        </fieldset>
      </form>
    </div>
  </Section>;
}
