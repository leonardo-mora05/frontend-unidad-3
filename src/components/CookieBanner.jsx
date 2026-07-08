import React, { useState, useEffect } from 'react';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!document.cookie.includes('volniton_terminos_aceptados=true')) {
      setShowBanner(true);
    }
  }, []);

  const aceptarCookies = () => {
    const fecha = new Date();
    fecha.setTime(fecha.getTime() + (7 * 24 * 60 * 60 * 1000));
    document.cookie = `volniton_terminos_aceptados=true; expires=${fecha.toUTCString()}; path=/`;
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '0', left: '0', width: '100%', 
      backgroundColor: '#0056b3', color: 'white', padding: '15px', 
      textAlign: 'center', zIndex: 1000, boxSizing: 'border-box'
    }}>
      <p style={{ display: 'inline-block', margin: '0 20px 0 0' }}>
        Este sitio utiliza cookies para asegurar que obtengas la mejor experiencia en nuestro radar de seguridad.
      </p>
      <button 
        onClick={aceptarCookies} 
        style={{ padding: '8px 16px', cursor: 'pointer', borderRadius: '5px', border: 'none', fontWeight: 'bold' }}
      >
        Entendido
      </button>
    </div>
  );
};

export default CookieBanner;