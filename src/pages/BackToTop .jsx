import React, { useState, useEffect } from 'react';
import './Back.css'
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="btn btn2 btn-success  position-fixed bottom-0 end-0 m-4 animate__animated animate__fadeIn"
        style={{
          zIndex: 1000,
          width: '60px',
          height: '60px',
          padding: 0,
          fontSize: '1.5rem',
          lineHeight: '1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        aria-label="Retour en haut"
      >
        <i className="bi bi-chevron-up"></i>
      </button>
      
    )
  );
};

export default BackToTop;
