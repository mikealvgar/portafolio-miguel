import { Briefcase, Code2, Terminal } from 'lucide-react';
import {
  SiJavascript, SiTypescript, SiDart, SiPhp, SiPython, SiHtml5, SiCss,
  SiReact, SiVuedotjs, SiAngular, SiAstro, SiNextdotjs,
  SiNodedotjs, SiNestjs, SiLaravel, SiFirebase, SiSupabase, SiGraphql,
  SiFlutter, SiGooglegemini
} from 'react-icons/si';
import { FaJava, FaDatabase, FaRobot, FaTerminal, FaFileAlt, FaProjectDiagram } from 'react-icons/fa';
import ContactSection from '../components/ContactSection';
import Hero from '../components/Hero';
import LatestPosts from '../components/LatestPosts';
import ProjectsSection from '../components/ProjectsSection';
import Reveal from '../components/Reveal';
import Section from '../components/Section';
import Seo from '../components/Seo';

const getSkillIcon = (skillName: string) => {
  const iconProps = { size: 16, 'aria-hidden': true };
  switch (skillName) {
    case 'JavaScript': return <SiJavascript {...iconProps} />;
    case 'TypeScript': return <SiTypescript {...iconProps} />;
    case 'Dart': return <SiDart {...iconProps} />;
    case 'Java': return <FaJava {...iconProps} />;
    case 'PHP': return <SiPhp {...iconProps} />;
    case 'Python': return <SiPython {...iconProps} />;
    case 'HTML5/CSS3': return <div style={{display:'flex',gap:'4px'}}><SiHtml5 {...iconProps}/><SiCss {...iconProps}/></div>;
    
    case 'React': return <SiReact {...iconProps} />;
    case 'Vue':
    case 'Vue.js': return <SiVuedotjs {...iconProps} />;
    case 'Angular': return <SiAngular {...iconProps} />;
    case 'Astro': return <SiAstro {...iconProps} />;
    case 'Next.js': return <SiNextdotjs {...iconProps} />;
    
    case 'Node.js': return <SiNodedotjs {...iconProps} />;
    case 'NestJS': return <SiNestjs {...iconProps} />;
    case 'Laravel': return <SiLaravel {...iconProps} />;
    case 'SQL': return <FaDatabase {...iconProps} />;
    case 'Firebase': return <SiFirebase {...iconProps} />;
    case 'Supabase': return <SiSupabase {...iconProps} />;
    case 'GraphQL': return <SiGraphql {...iconProps} />;
    
    case 'Flutter': return <SiFlutter {...iconProps} />;
    
    case 'Gemini': return <SiGooglegemini {...iconProps} />;
    case 'Claude': return <FaRobot {...iconProps} />;
    case 'Antigravity CLI': return <FaTerminal {...iconProps} />;
    case 'Spec Driven Development': return <FaFileAlt {...iconProps} />;
    case 'Agentic Workflows': return <FaProjectDiagram {...iconProps} />;
    
    default: return null;
  }
};

const SkillChip = ({ name }: { name: string }) => (
  <span className="skill-chip">
    {getSkillIcon(name)}
    {name}
  </span>
);

const skillGroups = [
  { title: 'Lenguajes', skills: ['JavaScript', 'TypeScript', 'Dart', 'Java', 'PHP', 'Python', 'HTML5/CSS3'] },
  { title: 'Frontend', skills: ['React', 'Vue', 'Angular', 'Astro', 'Next.js'] },
  { title: 'Backend & DB', skills: ['Node.js', 'NestJS', 'Laravel', 'SQL', 'Firebase', 'Supabase', 'GraphQL'] }
];

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1} className="container">
      <Seo
        title="Miguel Alvarez Garcia | Portafolio"
        description="Portafolio Web de Miguel Alvarez Garcia, Ingeniero Informático especializado en Frontend y Móvil."
        image="/sdd-banner.jpg"
        socialTitle="Miguel Alvarez | Portafolio & Blog"
        socialDescription="Desarrollador Frontend y Móvil. Echa un vistazo a mis proyectos y artículos técnicos."
      />

      <Hero />
      <ProjectsSection />

      <Section id="experiencia" title="Experiencia" icon={Briefcase} accent="green">
        <div className="stack-lg">
          <Reveal className="card">
            <div className="card-header">
              <div>
                <h3 className="heading-md">Desarrollador Frontend Web y Móvil</h3>
                <p className="text-accent">Gtec Software</p>
              </div>
              <span className="card-date">Mar 2025 – Actualidad</span>
            </div>
            {/* TODO: agregar las tecnologías de esta etapa; el CV no las indica. */}
            <ul className="detail-list">
              <li><strong>Sector Asegurador (GNP) - App de Médicos:</strong> Desarrollo e implementación de funcionalidades para la cotización de operaciones y revisiones médicas, calculando montos dinámicamente según el estado y la póliza del asegurado.</li>
              <li><strong>Plataformas Fintech (Tekae):</strong> Desarrollo y mantenimiento de la app Tekae pago de servicios.</li>
              <li><strong>Sector Asegurador (GNP) - Generador de Landing Pages:</strong> Desarrollo de un generador de landing pages mediante un lienzo interactivo tipo Canvas con funcionalidad drag and drop de componentes.</li>
            </ul>
          </Reveal>

          <Reveal className="card">
            <div className="card-header">
              <div>
                <h3 className="heading-md">Desarrollador Frontend & Flutter</h3>
                <p className="text-accent">Stratplus</p>
              </div>
              <span className="card-date">2024 – 2025</span>
            </div>
            <ul className="detail-list">
              <li><strong>App de Casino (Arquitectura y Rendimiento):</strong> Diseñé la arquitectura del monorepo que permitió unificar 3 aplicaciones móviles, optimizando las animaciones en Flutter para lograr una <strong>mejor eficiencia</strong> incluso en dispositivos de gama baja.</li>
              <li><strong>Administrador de Cocina:</strong> Participé como desarrollador enfocándome en la implementación de características y corrección de bugs, logrando mejorar significativamente la eficiencia y estabilidad del panel web administrativo.</li>
            </ul>
            <div className="chip-row">
              <SkillChip name="Flutter" />
              <SkillChip name="Dart" />
              <SkillChip name="React" />
              <SkillChip name="TypeScript" />
            </div>
          </Reveal>

          <Reveal className="card">
            <div className="card-header">
              <div>
                <h3 className="heading-md">Desarrollador Frontend Web y Móvil</h3>
                <p className="text-accent">Gtec Software</p>
              </div>
              <span className="card-date">Ene 2020 – Jun 2025</span>
            </div>
            <ul className="detail-list">
              <li><strong>Sector Ganadero (Grupo Bal):</strong> Desarrollé módulos clave con sincronización offline robusta, permitiendo operar en zonas sin internet y asegurando el 100% de la integridad de los datos al reconectar.</li>
              <li><strong>Sector Asegurador (GNP):</strong> Automaticé la captura de la Constancia de Régimen Fiscal extrayendo datos desde PDFs, reduciendo el tiempo de ingreso de datos para los clientes en un <strong>40%</strong>.</li>
              <li><strong>Plataformas Fintech (Tekae):</strong> Lideré la actualización tecnológica del ecosistema (Vue.js / Flutter), optimizando la arquitectura base para reducir los tiempos de carga en un <strong>35%</strong> y agilizar el flujo de pagos.</li>
              <li><strong>DevOps & Gestión:</strong> Gestor de control de versiones con Git, encargado de los despliegues a producción y publicación continua en tiendas de aplicaciones.</li>
            </ul>
            <div className="chip-row">
              <SkillChip name="Flutter" />
              <SkillChip name="Vue.js" />
              <SkillChip name="Angular" />
              <SkillChip name="React" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="ia" title="Desarrollo Asistido por IA" icon={Terminal} accent="violet">
        <Reveal className="card">
          <h3 className="heading-md">Flujos de Trabajo con IA & Agentic Coding</h3>
          <p className="text-accent">Ecosistema Inteligente</p>
          <ul className="detail-list">
            <li><strong>Modelos & Asistentes:</strong> Integración profunda de modelos avanzados como Gemini, Claude, y entornos como Antigravity CLI para acelerar la escritura, refactorización y depuración de código complejo.</li>
            <li><strong>Spec Driven Development (SDD) & Open Spec:</strong> Diseño y desarrollo guiado por especificaciones claras, asegurando que la IA genere código predecible y alineado con los requerimientos del producto desde la arquitectura base.</li>
            <li><strong>Alineación y "Grill Me":</strong> Uso de sesiones interactivas ("Grill-me") con agentes IA para alinear decisiones de diseño, debatir arquitectura y resolver ambigüedades antes de escribir la primera línea de código.</li>
          </ul>
          <div className="chip-row">
            <SkillChip name="Gemini" />
            <SkillChip name="Claude" />
            <SkillChip name="Antigravity CLI" />
            <SkillChip name="Spec Driven Development" />
            <SkillChip name="Agentic Workflows" />
          </div>
        </Reveal>
      </Section>

      <Section id="stack" title="Stack Tecnológico" icon={Code2} accent="yellow">
        <div className="card-grid">
          {skillGroups.map(({ title, skills }) => (
            <Reveal key={title} className="card">
              <h3 className="heading-md">{title}</h3>
              <div className="chip-row">
                {skills.map(skill => <SkillChip key={skill} name={skill} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <LatestPosts />
      <ContactSection />

      <footer className="site-footer">
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Miguel Alvarez Garcia. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
