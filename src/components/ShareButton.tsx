import { useState } from 'react';
import { Share2 } from 'lucide-react';

interface ShareButtonProps {
  title: string;
  path: string;
}

export default function ShareButton({ title, path }: ShareButtonProps) {
  const [status, setStatus] = useState('');

  const handleShare = async () => {
    const url = window.location.origin + path;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setStatus('Enlace copiado');
      }
    } catch (error) {
      // Cerrar el menú de compartir no es un error
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setStatus('No se pudo compartir');
    }
  };

  return (
    <span className="share">
      <button type="button" onClick={handleShare} className="btn-secondary btn-small">
        <Share2 size={16} aria-hidden="true" /> Compartir
      </button>
      <span role="status" className="share-status">{status}</span>
    </span>
  );
}
