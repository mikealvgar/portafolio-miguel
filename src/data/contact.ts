import { profile } from './profile';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

// TODO: elegir un servicio y definir estas variables en .env.local y en Vercel.
// Sirve cualquier servicio que acepte JSON por POST (Web3Forms, Formspree o una función propia).
// La clave queda en el navegador: usa solo claves públicas, nunca secretas.
const endpoint: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT;
const accessKey: string | undefined = import.meta.env.VITE_CONTACT_ACCESS_KEY;

export const isContactConfigured = Boolean(endpoint);

export async function sendMessage(message: ContactMessage): Promise<void> {
  if (!endpoint) throw new Error('VITE_CONTACT_ENDPOINT no está definido');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...message, ...(accessKey && { access_key: accessKey }) }),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`El servicio respondió ${response.status}`);
}

export function buildMailto({ name, email, message }: ContactMessage): string {
  const subject = encodeURIComponent(`Nuevo mensaje de portafolio de: ${name}`);
  const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}
