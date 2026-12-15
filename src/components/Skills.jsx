import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const CATEGORIES = [
  {
    fr: 'Langages', en: 'Languages',
    items: ['C#', 'JavaScript', 'TypeScript', 'HTML / CSS', 'PHP', ['Assembleur MASM', 'MASM Assembly'], 'XML'],
  },
  {
    fr: 'Frameworks & bibliothèques', en: 'Frameworks & libraries',
    items: ['React', 'React Native', 'ASP.NET', 'Entity Framework', 'Django', 'Bootstrap', 'Redux Toolkit', 'Axios'],
  },
  {
    fr: 'Bases de données', en: 'Databases',
    items: ['MySQL', 'SQL Server', 'MariaDB', 'NoSQL'],
  },
  {
    fr: 'Architecture & API', en: 'Architecture & APIs',
    items: ['Microservices', 'REST API', 'JWT Authentication', 'Swagger', 'Ocelot Gateway', 'Stripe Payment', 'Clean Architecture', 'MVVM'],
  },
  {
    fr: 'Outils & environnements', en: 'Tools & environments',
    items: ['Git & GitHub', 'GitLab', 'Visual Studio', 'VS Code', 'Postman', 'Azure DevOps', 'Linux', 'Windows', 'Draw.io', 'Visual Paradigm', 'Canva', 'Overleaf (LaTeX)'],
  },
  {
    fr: 'Cloud, réseaux & méthodes', en: 'Cloud, networks & methods',
    items: ['Azure', 'CI/CD', 'Cisco', 'Wireshark', ['Tests unitaires', 'Unit testing'], 'Agile (Scrum)'],
  },
];

const Skills = () => {
  const { t, lang } = useLang();
  const i = lang === 'en' ? 1 : 0;
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setTitleVisible(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('#skills .reveal, #skills .reveal-scale');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" style={{ background: '#FFF9EB' }}>
      <div className="section-container">

        <div className="text-center mb-16 reveal">
          <h2 ref={titleRef} className={`section-title section-title-tech ${titleVisible ? 'visible' : ''}`}>
            {t('Mes Compétences', 'My Skills')}
          </h2>
          <p className="mt-6 text-base max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            {t('Clique sur une catégorie pour afficher les compétences associées.', 'Click a category to show its skills.')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 items-start max-w-4xl mx-auto">
          {CATEGORIES.map((cat, idx) => {
            const isOpen = open === idx;
            return (
              <div key={cat.fr} className="reveal-scale"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  border: `1px solid ${isOpen ? '#2D5A3D' : 'rgba(159,178,172,0.4)'}`,
                  borderLeft: `4px solid ${isOpen ? '#2D5A3D' : '#5D0D18'}`,
                  transitionDelay: `${idx * 0.06}s`,
                }}>
                <button type="button" onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  <span>
                    <span className="font-heading font-bold text-base block" style={{ color: '#5D0D18' }}>
                      {t(cat.fr, cat.en)}
                    </span>
                    <span className="text-xs" style={{ color: '#6B7280' }}>
                      {cat.items.length} {t('compétences', 'skills')}
                    </span>
                  </span>
                  <span className="font-mono text-xl" style={{ color: '#2D5A3D' }}>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 flex flex-wrap gap-2" style={{ borderTop: '1px solid rgba(45,90,61,0.25)', paddingTop: '14px' }}>
                    {cat.items.map((item) => {
                      const label = Array.isArray(item) ? item[i] : item;
                      return <span key={label} className="tech-badge">{label}</span>;
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
