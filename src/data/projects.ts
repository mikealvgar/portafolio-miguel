export interface Project {
  id: string;
  name: string;
  sector: string;
  /** Dato principal que se muestra en grande. */
  highlight: { value: string; label: string };
  problem: string;
  role: string;
  result: string;
  technologies?: string[];
  image?: { src: string; alt: string };
  link?: { href: string; label: string };
}

// Para editar una tarjeta, cambia sus textos aquí. Los campos con "?" son opcionales.
// TODO: agregar capturas (image) y enlaces (link) cuando existan.
export const projects: Project[] = [
  {
    id: 'tekae',
    name: 'Tekae',
    sector: 'Fintech',
    highlight: { value: '35%', label: 'menos tiempo de carga' },
    problem: 'Había que reducir los tiempos de carga y agilizar el flujo de pagos.',
    role: 'Lideré la actualización tecnológica del ecosistema en Vue.js y Flutter.',
    result: 'Una arquitectura base optimizada, con 35% menos tiempo de carga.',
    technologies: ['Vue.js', 'Flutter']
  },
  {
    id: 'gnp',
    name: 'GNP',
    sector: 'Seguros',
    highlight: { value: '40%', label: 'menos tiempo de ingreso de datos' },
    problem: 'Los clientes dedicaban tiempo a ingresar los datos de su Constancia de Régimen Fiscal.',
    role: 'Automaticé la captura extrayendo los datos desde el PDF.',
    result: 'El tiempo de ingreso de datos para los clientes bajó 40%.'
    // TODO: agregar technologies; el sitio no indica cuáles se usaron en este proyecto.
  },
  {
    id: 'grupo-bal',
    name: 'Grupo Bal',
    sector: 'Ganadería',
    highlight: { value: 'Offline', label: 'operación en zonas sin internet' },
    problem: 'La operación ocurre en zonas sin internet.',
    role: 'Desarrollé módulos clave con sincronización offline.',
    result: 'Se puede trabajar sin conexión y los datos se sincronizan íntegros al reconectar.'
    // TODO: agregar technologies; el sitio no indica cuáles se usaron en este proyecto.
  }
];
