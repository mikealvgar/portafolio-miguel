import { ArrowDown, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiDart, SiFlutter, SiReact, SiTypescript, SiVuedotjs } from 'react-icons/si';
import { profile } from '../data/profile';

const HeroArt = () => (
  <div className="hero-art" aria-hidden="true">
    <div className="hero-art-main accent-green">{'>_'}</div>
    <div className="accent-violet"><SiReact size={44} /></div>
    <div className="accent-yellow"><SiTypescript size={40} /></div>
    <div className="accent-coral"><SiVuedotjs size={44} /></div>
    <div className="hero-art-wide accent-violet">
      <SiFlutter size={40} />
      <SiDart size={40} style={{ marginLeft: '1.5rem' }} />
    </div>
  </div>
);

export default function Hero() {
  return (
    <section className="hero accent-green" aria-labelledby="hero-title">
      <div>
        {profile.available && <p className="availability">Disponible para nuevos proyectos</p>}

        <h1 id="hero-title" className="heading-xl">
          <span className="hero-greeting">Hola, soy </span>
          {profile.name}
        </h1>

        <p className="hero-role">
          <span>Ingeniero Informático &amp;</span>{' '}
          <span>Desarrollador Frontend</span>
        </p>

        <p className="hero-intro">
          Especializado en el desarrollo Frontend Web y Móvil de alto rendimiento.
          Apasionado por crear experiencias de usuario excepcionales mediante interfaces dinámicas,
          Progressive Web Apps (PWAs) y arquitecturas escalables.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="btn-primary">
            <ArrowDown size={18} aria-hidden="true" /> Ver proyectos
          </a>
          <a href={profile.cvUrl} download className="btn-secondary">
            <Download size={18} aria-hidden="true" /> Descargar CV
          </a>
        </div>

        <ul className="hero-social">
          {profile.githubUrl && (
            <li><a href={profile.githubUrl} aria-label="GitHub de Miguel Alvarez"><FaGithub size={22} aria-hidden="true" /></a></li>
          )}
          {profile.linkedinUrl && (
            <li><a href={profile.linkedinUrl} aria-label="LinkedIn de Miguel Alvarez"><FaLinkedin size={22} aria-hidden="true" /></a></li>
          )}
          <li><a href={`mailto:${profile.email}`} aria-label="Enviar correo a Miguel Alvarez"><Mail size={22} aria-hidden="true" /></a></li>
        </ul>
      </div>

      {profile.photo
        ? <img className="hero-photo" src={profile.photo.src} alt={profile.photo.alt} />
        : <HeroArt />}
    </section>
  );
}
