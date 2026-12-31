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
    id: 'kamadeva',
    name: 'Kamadeva System',
    sector: 'Comercio minorista',
    highlight: { value: 'POS', label: 'ventas, inventario y caja en un solo sistema' },
    problem: 'Un comercio necesita controlar ventas, existencias, compras y cortes de caja en un mismo lugar.',
    role: 'Desarrollé la aplicación en Flutter y la API en NestJS, con PostgreSQL y Prisma.',
    result: 'Un sistema con punto de venta, cotizaciones, inventario con historial de movimientos, roles de usuario y tablero de indicadores.',
    technologies: ['Flutter', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma']
  },
  {
    id: 'distribu',
    name: 'Distribu',
    sector: 'Distribución y ventas',
    highlight: { value: 'Mayoreo', label: 'y medio mayoreo en una sola app' },
    problem: 'Vender al mayoreo implica coordinar productos, almacenes, compras, ventas y clientes.',
    role: 'Desarrollé la app multiplataforma en Flutter con Clean Architecture y la landing en Astro.',
    result: 'Una app con ventas, compras, almacenes, kardex y cartera, además de catálogo y cotizaciones para clientes.',
    technologies: ['Flutter', 'Dart', 'Astro', 'React']
  }
];
