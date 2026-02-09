import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-copy">
          © {currentYear} Tu Empresa. Todos los derechos reservados.
        </p>
        <p className="footer-dev">
          Desarrollado por{' '}
          <a 
            href="https://219labs-promo.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            219Labs
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;