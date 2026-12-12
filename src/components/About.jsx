import React, { useEffect } from 'react';
import { useLang } from '../i18n/LanguageContext';

const BURG = '#5D0D18';
const FOREST = '#2D5A3D';
const SAGE = '#5F7F77';
const GOLD = '#B8860B';

const KEY_TECH = [
  { color: BURG, fr: 'React & JavaScript', en: 'React & JavaScript', note: ['interfaces web modernes', 'modern web interfaces'] },
  { color: BURG, fr: 'React Native',       en: 'React Native',       note: ['applications mobiles', 'mobile apps'] },
  { color: BURG, fr: 'HTML / CSS',         en: 'HTML / CSS',         note: ['intégration soignée', 'polished integration'] },
  { color: BURG, fr: 'C# & ASP.NET',       en: 'C# & ASP.NET',       note: ['logique métier et API', 'business logic and APIs'] },
  { color: BURG, fr: 'MySQL & SQL Server', en: 'MySQL & SQL Server', note: ['données et analyse', 'data and analysis'] },
];

const About = () => {
  const { t, lang } = useLang();

  useEffect(() => {
    const els = document.querySelectorAll('#about .reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const p = 'text-base leading-relaxed text-justify';
  const i = lang === 'en' ? 1 : 0;

  return (
    <section id="about" style={{ background: 'rgba(255,249,235,0.8)' }}>
      <div className="section-container">
        <div className="text-center mb-14 reveal">
          <h2 className="section-title">{t('À propos de moi', 'About me')}</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6" style={{ color: '#4B5563' }}>

          <p className={`${p} reveal`}>
            {lang === 'fr' ? (
              <>
                Je conçois des logiciels qui résolvent de vrais problèmes. Mon expérience en <strong style={{ color: BURG }}>service
                à la clientèle</strong> m&apos;a appris à écouter ce dont les gens ont réellement besoin ; mon <strong style={{ color: BURG }}>baccalauréat
                à l&apos;UQAR</strong> m&apos;a donné les outils pour y répondre, et mes <strong style={{ color: BURG }}>projets</strong> (dont
                AnatOasis, primé au Fi3e) m&apos;ont permis de le prouver. Toujours curieuse, j&apos;apprends chaque jour de nouveaux outils.
              </>
            ) : (
              <>
                I build software that solves real problems. My <strong style={{ color: BURG }}>customer service</strong> experience
                taught me to listen to what people actually need; my <strong style={{ color: BURG }}>degree at UQAR</strong> gave me the
                tools to answer it, and my <strong style={{ color: BURG }}>projects</strong> (including AnatOasis, awarded at Fi3e) let me
                prove it. Always curious, I learn new tools every day.
              </>
            )}
          </p>

          <div className="reveal">
            <h3 className="font-heading font-bold text-sm tracking-widest uppercase mb-4" style={{ color: FOREST }}>
              {t('Compétences techniques clés', 'Key technical skills')}
            </h3>
            <ul className="space-y-2">
              {KEY_TECH.map((s) => (
                <li key={s.fr} className="flex items-start gap-3 text-base">
                  <span aria-hidden="true" className="inline-block flex-shrink-0" style={{ width: 10, height: 10, marginTop: 8, background: FOREST }} />
                  <span><strong style={{ color: BURG }}>{t(s.fr, s.en)}</strong> — {s.note[i]}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className={`${p} reveal`}>
            {lang === 'fr' ? (
              <>
                Côté humain, je mise sur <strong style={{ color: BURG }}>l&apos;écoute</strong>, une <strong style={{ color: BURG }}>communication
                claire</strong> et le <strong style={{ color: BURG }}>travail d&apos;équipe</strong>. En dehors du code, j&apos;apprends par les
                livres et les vidéos : rester curieuse fait partie du métier.
              </>
            ) : (
              <>
                On the human side, I rely on <strong style={{ color: BURG }}>listening</strong>, <strong style={{ color: BURG }}>clear
                communication</strong> and <strong style={{ color: BURG }}>teamwork</strong>. Outside of code, I learn through books and
                videos: staying curious is part of the job.
              </>
            )}
          </p>

        </div>
      </div>
    </section>
  );
};

export default About;
