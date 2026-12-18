import React, { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const EXPERIENCES = [
  {
    id: 5,
    title: 'Conseillère aux ventes',
    company: 'CAA-Québec',
    location: 'Lévis, QC',
    period: 'Novembre 2026 – Présent',
    points: [
      "Accueillir et conseiller la clientèle du centre de voyages de façon chaleureuse et personnalisée",
      "Conseiller les clients sur les produits, promotions et projets de voyage selon leurs besoins",
      "Présenter les avantages de la carte de membre CAA-Québec et contribuer aux objectifs de vente",
      "Réaliser la prise de photos passeport et préparer les permis de conduire internationaux",
      "Collaborer avec l'équipe pour atteindre et dépasser les objectifs fixés",
    ],
  },
  {
    id: 1,
    title: 'Conseillère / Caissière',
    company: 'Aubainerie',
    location: 'Lévis, QC',
    period: 'Août 2025 – Présent',
    points: [
      "Accueillir et conseiller la clientèle pour une expérience d'achat personnalisée",
      "Opérer la caisse : encaissements, échanges, remboursements et fidélisation",
      "Maintenir la propreté et l'organisation du département",
      "Assurer la mise en rayon, l'étiquetage et la disponibilité des produits",
    ],
  },
  {
    id: 2,
    title: 'Équipière',
    company: 'Tim Hortons',
    location: 'Lévis, QC',
    period: 'Juin – Août 2025',
    points: [
      'Offrir un service rapide, courtois et professionnel aux clients',
      'Gérer les commandes et les paiements avec précision à la caisse',
      'Préparer les boissons et produits alimentaires selon les normes de qualité',
      "Collaborer efficacement avec l'équipe pour assurer un service fluide",
    ],
  },
  {
    id: 3,
    title: 'Accompagnatrice au camp de jour',
    company: 'Ville de Lévis',
    location: 'Lévis, QC',
    period: 'Juillet – Août 2024',
    points: [
      "Encourager les enfants à s'intégrer et participer aux activités",
      'Communiquer avec les parents via des bilans quotidiens',
      "Proposer des activités éducatives et gérer les comportements avec discipline positive",
    ],
  },
];

const resolveAsset = (path) => {
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, '')}`;
};

const EXPERIENCES_EN = {
  5: {
    title: 'Sales Advisor',
    company: 'CAA-Québec · Travel Centre',
    period: 'November 2026 – Present',
    points: [
      'Welcome and advise travel centre customers in a warm and personalized way',
      'Advise customers on products, promotions and travel plans based on their needs',
      'Present the benefits of the CAA-Québec membership and contribute to sales targets',
      'Take passport photos and prepare international driving permits',
      'Work with the team to reach and exceed set objectives',
    ],
  },
  1: {
    title: 'Sales Advisor / Cashier',
    period: 'August 2025 – Present',
    points: [
      'Welcome and advise customers for a personalized shopping experience',
      'Operate the cash register: payments, exchanges, refunds and loyalty',
      'Keep the department clean and organized',
      'Handle stocking, labeling and product availability',
    ],
  },
  2: {
    title: 'Team Member',
    period: 'June – August 2025',
    points: [
      'Provide fast, courteous and professional service to customers',
      'Handle orders and payments accurately at the register',
      'Prepare drinks and food products according to quality standards',
      'Work effectively with the team to keep service running smoothly',
    ],
  },
  3: {
    title: 'Day Camp Counselor',
    company: 'City of Lévis',
    period: 'July – August 2024',
    points: [
      'Encourage children to join in and take part in activities',
      'Communicate with parents through daily reports',
      'Offer educational activities and manage behavior with positive discipline',
    ],
  },
};

const Experience = () => {
  const { t, lang } = useLang();
  const L = (item, map) => (lang === 'en' ? { ...item, ...(map[item.id] || {}) } : item);
  const [showAllExp, setShowAllExp] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('#experience .reveal, #experience .reveal-left, #experience .reveal-right, #experience .reveal-scale');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [showAllExp]);

  return (
    <>
    <section id="experience" style={{ background: '#FFF9EB' }}>
      <div className="section-container">

        {/* Title */}
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">{t('Expériences professionnelles', 'Professionals Experiences')}</h2>
        </div>

        {/* ---- Professional experience ---- */}
        <div className="mb-16">

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(93,13,24,0.2), rgba(159,178,172,0.3), rgba(93,13,24,0.2), transparent)' }} />

            <div className="space-y-6">
              {(showAllExp ? EXPERIENCES : EXPERIENCES.slice(0, 2)).map((baseExp, idx) => {
                const exp = L(baseExp, EXPERIENCES_EN);
                return (
                <div key={exp.id} className="reveal-scale flex gap-6" style={{ transitionDelay: `${idx * 0.1}s` }}>
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center flex-shrink-0">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl z-10"
                      style={{
                        background: 'rgba(255,255,255,0.9)',
                        border: '2px solid rgba(93,13,24,0.2)',
                        boxShadow: '0 0 12px rgba(93,13,24,0.08)',
                      }}>
                      <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(93,13,24,0.5)', display: 'inline-block', transform: 'rotate(45deg)' }} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 rounded-xl p-5 transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      border: '1px solid rgba(159,178,172,0.3)',
                      backdropFilter: 'blur(10px)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(93,13,24,0.1)'; e.currentTarget.style.borderColor = 'rgba(93,13,24,0.2)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(159,178,172,0.3)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-2">
                      <div>
                        <h4 className="font-heading font-bold text-lg" style={{ color: '#5D0D18' }}>{exp.title}</h4>
                        <p className="font-semibold text-sm" style={{ color: '#9FB2AC' }}>{exp.company}</p>
                        <p className="text-sm" style={{ color: '#9B9B9B' }}>{exp.location}</p>
                      </div>
                      <span className="font-mono text-xs px-3 py-1.5 rounded self-start"
                        style={{ background: 'rgba(93,13,24,0.06)', border: '1px solid rgba(93,13,24,0.2)', color: '#5D0D18', whiteSpace: 'nowrap' }}>
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5 mt-3" style={{ borderTop: '1px solid rgba(159,178,172,0.2)', paddingTop: '12px' }}>
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#6B7280' }}>
                          <span style={{ color: '#9FB2AC', marginTop: '2px', flexShrink: 0 }}>▸</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
          {EXPERIENCES.length > 2 && (
            <div className="text-center mt-6 reveal">
              <button
                onClick={() => setShowAllExp(prev => !prev)}
                className="font-mono text-sm transition-all duration-300"
                style={{
                  padding: '8px 24px', borderRadius: '8px', cursor: 'pointer',
                  border: '1px solid rgba(93,13,24,0.35)',
                  background: showAllExp ? 'rgba(93,13,24,0.08)' : 'rgba(93,13,24,0.04)',
                  color: '#5D0D18',
                }}>
                {showAllExp ? t('— Voir moins', '— Show less') : t(`+ Voir toutes les expériences (${EXPERIENCES.length - 2} de plus)`, `+ View all experiences (${EXPERIENCES.length - 2} more)`)}
              </button>
            </div>
          )}
        </div>

      </div>
    </section>

    
    </>
  );
};

export default Experience;
