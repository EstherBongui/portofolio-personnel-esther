import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const CATEGORIES = [
  {
    fr: 'Langages', en: 'Languages',
    items: ['C#', 'JavaScript', 'TypeScript', 'Python', 'HTML / CSS', 'PHP', 'SQL', ['Assembleur MASM', 'MASM Assembly'], 'XML'],
  },
  {
    fr: 'Frameworks & bibliothèques', en: 'Frameworks & libraries',
    items: ['React', 'React Native', 'Expo', 'ASP.NET', 'Razor', 'WPF', 'Entity Framework', 'Django', 'Bootstrap', 'Tailwind CSS', 'Redux Toolkit', 'Axios', 'Vite'],
  },
  {
    fr: 'Bases de données', en: 'Databases',
    items: ['MySQL', 'SQL Server', 'MariaDB', 'SQLite', 'Firebase', 'NoSQL'],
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
    items: ['Azure', ['Infonuagique', 'Cloud Computing'], 'DevOps', 'CI/CD', 'Cisco', 'Wireshark', ['Soutien technique', 'Technical support'], ['Tests unitaires', 'Unit testing'], 'Agile (Scrum)'],
  },
];

const Skills = () => {
  const { t, lang } = useLang();
  const i = lang === 'en' ? 1 : 0;
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);
  const [active, setActive] = useState(0);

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
            {t('Choisis une catégorie dans le menu pour voir les compétences associées.', 'Pick a category in the menu to see its skills.')}
          </p>
        </div>

        <div className="reveal-scale max-w-4xl mx-auto grid md:grid-cols-[17rem_1fr]"
          style={{ gap: 0 }}>

          {/* Navigation verticale */}
          <nav aria-label={t('Catégories de compétences', 'Skill categories')}
            className="flex md:flex-col overflow-x-auto md:overflow-visible md:border-r-2"
            style={{ gap: '0.25rem', borderColor: '#2D5A3D' }}>
            {CATEGORIES.map((cat, idx) => {
              const isActive = active === idx;
              return (
                <button key={cat.fr} type="button" onClick={() => setActive(idx)}
                  aria-current={isActive}
                  className="text-left px-5 py-4 whitespace-nowrap md:whitespace-normal transition-colors duration-200"
                  style={{
                    cursor: 'pointer',
                    border: 'none',
                    borderRight: `4px solid ${isActive ? '#5D0D18' : 'transparent'}`,
                    boxShadow: isActive ? '2px 0 0 #5D0D18' : 'none',
                    background: 'transparent',
                    color: '#4B5563',
                    fontWeight: 500,
                  }}>
                  {t(cat.fr, cat.en)}
                </button>
              );
            })}
          </nav>

          {/* Contenu */}
          <div className="py-2 md:pl-8" style={{ minHeight: '16rem' }}>
            <p className="text-sm font-semibold mb-4" style={{ color: '#2D5A3D' }}>
              {CATEGORIES[active].items.length} {t('compétences', 'skills')}
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES[active].items.map((item) => {
                const label = Array.isArray(item) ? item[i] : item;
                return <span key={label} className="tech-badge" style={{ fontSize: '0.85rem', padding: '6px 14px', border: 'none', background: 'rgba(45,90,61,0.09)' }}>{label}</span>;
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
