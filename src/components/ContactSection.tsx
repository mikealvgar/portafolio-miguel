import { useState } from 'react';
import { Calendar, Mail, MapPin } from 'lucide-react';
import { buildMailto, isContactConfigured, sendMessage } from '../data/contact';
import type { ContactMessage } from '../data/contact';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import Section from './Section';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto';

const EMPTY_FORM: ContactMessage = { name: '', email: '', message: '' };

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: 'Enviando tu mensaje…',
  success: '¡Gracias! Tu mensaje se envió correctamente.',
  error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a ',
  mailto: 'Abrimos tu aplicación de correo: envía el mensaje desde ahí. Si no se abrió, escríbeme a '
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactMessage>(EMPTY_FORM);
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (!isContactConfigured) {
      window.location.href = buildMailto(formData);
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      await sendMessage(formData);
      setFormData(EMPTY_FORM);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const showEmail = status === 'error' || status === 'mailto';

  return (
    <Section id="contacto" title="Contacto" icon={Mail} accent="coral">
      <div className="card-grid">
        <Reveal className="card">
          <h3 className="heading-md">¿Hablamos?</h3>
          <p className="text-muted">
            Soy un desarrollador con experiencia en las áreas que menciono en mi CV y portafolio.
            Si tienes un proyecto en mente o una oportunidad laboral, no dudes en contactarme.
          </p>
          <ul className="contact-list">
            <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><MapPin size={20} aria-hidden="true" />Puebla</li>
            <li><Calendar size={20} aria-hidden="true" />Remoto, híbrido, presencial</li>
          </ul>
        </Reveal>

        <Reveal className="card">
          <form onSubmit={handleSubmit} className="form">
            <div className="form-field">
              <label htmlFor="name">Nombre</label>
              <input type="text" id="name" name="name" autoComplete="name" required
                value={formData.name} onChange={handleChange} className="form-input" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" autoComplete="email" required
                value={formData.email} onChange={handleChange} className="form-input" />
            </div>
            <div className="form-field">
              <label htmlFor="message">Mensaje</label>
              <textarea id="message" name="message" rows={4} required
                value={formData.message} onChange={handleChange} className="form-input" />
            </div>
            <button type="submit" className="btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
            </button>
            <p role="status" className="form-status" data-status={status}>
              {STATUS_TEXT[status]}
              {showEmail && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
