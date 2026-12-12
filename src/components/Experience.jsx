import React, { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const EXPERIENCES = [
  {
    id: 5,
    title: 'Conseillère aux ventes',
    company: 'CAA-Québec · Centre de voyages',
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

const FORMATIONS = [
  {
    id: 1,
    title: 'Baccalauréat en informatique — Diplômée',
    school: "Université du Québec à Rimouski (UQAR)",
    location: 'Lévis, QC',
    period: '2023 – 2026',
    description: 'Diplôme obtenu. Formation complète en développement logiciel, bases de données, réseaux et architectures informatiques.',
  },
  {
    id: 2,
    title: "Baccalauréat scientifique — Diplôme d'études secondaires",
    school: 'École privée Louis Gregory',
    location: 'Congo',
    period: '2019 – 2022',
    description: 'Baccalauréat général, mathématiques et sciences physiques.',
  },
];

const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Introduction to Back-End Development',
    issuer: 'Meta · Coursera',
    period: 'Juillet 2026',
    file: 'certifications/Certificat_BackEndDevelopment.pdf',
    verify: 'https://www.coursera.org/account/accomplishments/verify/T6600R2WGSJX',
  },
  {
    id: 2,
    title: 'Programming in Python',
    issuer: 'Meta · Coursera',
    period: 'Août 2026',
    file: 'certifications/Coursera_SAABTOTSON8G.pdf',
    verify: 'https://www.coursera.org/account/accomplishments/verify/SAABTOTSON8G',
  },
  {
    id: 3,
    title: 'Version Control',
    issuer: 'Meta · Coursera',
    period: 'Août 2026',
    file: 'certifications/Coursera_WYSQ66C2SCD3.pdf',
    verify: 'https://www.coursera.org/account/accomplishments/verify/WYSQ66C2SCD3',
  },
  {
    id: 4,
    title: 'Technical Support Fundamentals',
    issuer: 'Google · Coursera',
    period: 'Septembre 2026',
    file: 'certifications/Coursera_2LHYYAB5PFCP.pdf',
    verify: 'https://www.coursera.org/account/accomplishments/verify/2LHYYAB5PFCP',
  },
  {
    id: 5,
    title: 'Introduction to Databases for Back-End Development',
    issuer: 'Meta · Coursera',
    period: 'Septembre 2026',
    file: 'certifications/Coursera_LUZSLZGY6L9W.pdf',
    verify: 'https://coursera.org/verify/LUZSLZGY6L9W',
  },
  {
    id: 6,
    title: 'Introduction to DevOps',
    issuer: 'IBM · Coursera',
    period: 'Septembre 2026',
    file: 'certifications/Coursera_9DCCI6DT298O.pdf',
    verify: 'https://coursera.org/verify/9DCCI6DT298O',
  },
  {
    id: 7,
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM · Coursera',
    period: 'Octobre 2026',
    file: 'certifications/Coursera_ZXD5353OUZ77.pdf',
    verify: 'https://coursera.org/verify/ZXD5353OUZ77',
  },
  {
    id: 8,
    title: 'Django Web Framework',
    issuer: 'Meta · Coursera',
    period: 'Novembre 2026',
    file: 'certifications/Coursera_Q2GQPOALW5MA.pdf',
    verify: 'https://coursera.org/verify/Q2GQPOALW5MA',
  },
];

const CERT_CATEGORIES = [
  { fr: 'Back-end & bases de données', en: 'Back-end & databases', ids: [1, 5, 8] },
  { fr: 'Cloud & DevOps',              en: 'Cloud & DevOps',       ids: [7, 6] },
  { fr: 'Python & contrôle de version', en: 'Python & version control', ids: [2, 3] },
  { fr: 'Support technique',           en: 'Technical support',    ids: [4] },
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

const FORMATIONS_EN = {
  1: {
    title: 'Bachelor in Computer Science — Graduate',
    school: 'Université du Québec à Rimouski (UQAR)',
    description: 'Degree completed. Comprehensive training in software development, databases, networks and computer architectures.',
  },
  2: {
    title: 'Scientific Baccalaureate — High School Diploma',
    school: 'École privée Louis Gregory',
    location: 'Congo',
    description: 'General baccalaureate, mathematics and physical sciences.',
  },
};

const CERT_PERIOD_EN = {
  'Juillet 2026': 'July 2026', 'Août 2026': 'August 2026', 'Septembre 2026': 'September 2026',
  'Octobre 2026': 'October 2026', 'Novembre 2026': 'November 2026',
};

const Experience = () => {
  const { t, lang } = useLang();
  const L = (item, map) => (lang === 'en' ? { ...item, ...(map[item.id] || {}) } : item);
  const [showAllExp, setShowAllExp] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('#experience .reveal, #experience .reveal-left, #experience .reveal-right, #experience .reveal-scale, #certifications .reveal, #certifications .reveal-scale');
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
<h2 className="section-title">{t('Expérience professionnelle', 'Professional Experience')}</h2>
          <p className="mt-6 text-base max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            {t('Mon parcours professionnel, au service de la clientèle et du travail en équipe.', 'My professional background in customer service and teamwork.')}
          </p>
        </div>

        {/* ---- Professional experience ---- */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-10 reveal">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, rgba(93,13,24,0.2))' }} />
            <h3 className="font-mono text-sm font-semibold tracking-widest uppercase" style={{ color: '#5D0D18' }}>
              {t('Expériences Professionnelles', 'Professional Experience')}
            </h3>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, rgba(93,13,24,0.2))' }} />
          </div>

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

    <section id="certifications" style={{ background: '#FFF9EB' }}>
      <div className="section-container">
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">{t('Certifications', 'Certifications')}</h2>
          <p className="mt-6 text-base max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            {t('Certifications Coursera obtenues auprès de Meta, Google et IBM.', 'Coursera certifications from Meta, Google and IBM.')}
          </p>
        </div>

        <div>
          <div className="grid md:grid-cols-2 gap-6">
            {CERT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.fr}
                className="reveal-scale corner-bracket p-5"
                style={{
                  background: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(159,178,172,0.3)',
                  transitionDelay: `${idx * 0.08}s`,
                }}
              >
                <h4 className="font-heading font-bold text-base mb-3 pb-2"
                  style={{ color: '#5D0D18', borderBottom: '1px solid rgba(45,90,61,0.35)' }}>
                  {t(cat.fr, cat.en)}
                </h4>
                <ul className="space-y-3">
                  {cat.ids.map((id) => {
                    const cert = CERTIFICATIONS.find((x) => x.id === id);
                    if (!cert) return null;
                    return (
                      <li key={id} className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold" style={{ color: '#1a1a1a' }}>{cert.title}</div>
                          <div className="text-xs" style={{ color: '#6B7280' }}>
                            {cert.issuer} · {lang === 'en' ? (CERT_PERIOD_EN[cert.period] || cert.period) : cert.period}
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0 text-xs">
                          <a href={resolveAsset(cert.file)} target="_blank" rel="noopener noreferrer"
                            style={{ color: '#5D0D18', textDecoration: 'underline' }}>PDF</a>
                          {cert.verify && (
                            <a href={cert.verify} target="_blank" rel="noopener noreferrer"
                              style={{ color: '#2D5A3D', textDecoration: 'underline' }}>{t('Vérifier', 'Verify')}</a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
    </>
  );
};

export default Experience;
