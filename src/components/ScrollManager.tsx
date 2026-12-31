import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** React Router no desplaza la página por sí solo: lleva a la sección del ancla o al inicio. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}
