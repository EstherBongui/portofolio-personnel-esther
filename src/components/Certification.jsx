import React, { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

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

const CERT_PERIOD_EN = {
  'Juillet 2026': 'July 2026', 'Août 2026': 'August 2026', 'Septembre 2026': 'September 2026',
  'Octobre 2026': 'October 2026', 'Novembre 2026': 'November 2026',
};

const resolveAsset = (path) => {
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, '')}`;
};

const Certification = () => {
  const { t, lang } = useLang();
  const L = (item, map) => (lang === 'en' ? { ...item, ...(map[item.id] || {}) } : item);
  const [showAllExp, setShowAllExp] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll('#certifications .reveal, #certifications .reveal-scale');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [showAllExp]);

return (
    <>
<section id="certifications" style={{ background: '#FFF9EB' }}>
      <div className="section-container">
        <div className="text-center mb-16 reveal">
          <h2 className="section-title">{t('Certifications', 'Certifications')}</h2>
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

}

export default Certification;