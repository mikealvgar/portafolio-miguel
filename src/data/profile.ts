export interface Profile {
  name: string;
  email: string;
  siteUrl: string;
  cvUrl: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  available: boolean;
  photo: { src: string; alt: string } | null;
}

export const profile: Profile = {
  name: 'Miguel Alvarez Garcia',
  email: 'miguel.ag.0109@gmail.com',
  siteUrl: 'https://portafolio-miguel-phi.vercel.app',
  cvUrl: '/CV_Miguel_Alvarez.pdf',
  githubUrl: 'https://github.com/mikealvgar',
  // TODO: agregar la URL de LinkedIn. Mientras sea null, el icono no se muestra.
  linkedinUrl: null,
  // TODO: cambiar a true para mostrar "Disponible para nuevos proyectos".
  available: false,
  // TODO: agregar foto o captura en /public, ej. { src: '/foto.jpg', alt: 'Retrato de Miguel' }.
  // Mientras sea null, la portada muestra la composición de bloques.
  photo: null
};
