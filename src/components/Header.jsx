import React, { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  const navLinks = [
    { name: t('Accueil','Home'),      href: '#home'       },
    { name: t('À propos','About'),    href: '#about'      },
    { name: t('Compétences','Skills'), href: '#skills'     },
    { name: t('Projets','Projects'),      href: '#projects'   },
    { name: t('Prix','Awards'),         href: '#awards'     },
    { name: t('Expérience','Experience'),  href: '#experience' },
    { name: t('Certifications','Certifications'), href: '#certifications' },
  ];

  const LangSwitch = () => (
    <div className="flex items-center font-mono text-lg" style={{ border: '2px solid #2D5A3D' }}>
      {['fr', 'en'].map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)}
          aria-label={l === 'fr' ? 'Français' : 'English'}
          style={{
            padding: '0 10px', cursor: 'pointer', border: 'none',
            background: lang === l ? '#2D5A3D' : 'transparent',
            color: lang === l ? '#FFF9EB' : '#2D5A3D',
          }}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <header className="header-nav">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl md:text-3xl font-bold font-heading" style={{ color: '#5D0D18', textDecoration: 'none' }}>
              Portfolio
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-primary font-medium transition duration-300 font-heading"
              >
                {link.name}
              </a>
            ))}
            <LangSwitch />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <LangSwitch />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen
                  ? <path d="M6 18L18 6M6 6l12 12" />
                  : <path d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-2 text-gray-600 hover:text-primary font-medium transition duration-300 font-heading"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
