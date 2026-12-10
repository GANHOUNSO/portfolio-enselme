import React, { useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Code2, Database, Globe2, GraduationCap,
  Mail, MapPin, Menu, MonitorSmartphone, Phone, Send, Smartphone, X, Download,
  Braces, Terminal, Layers3, Linkedin
} from 'lucide-react';

const skills = [
  { group: 'Frontend', icon: <MonitorSmartphone />, items: ['HTML5', 'CSS3', 'JavaScript', 'React'] },
  { group: 'Backend & données', icon: <Database />, items: ['PHP', 'MySQL', 'Supabase'] },
  { group: 'Programmation', icon: <Braces />, items: ['Java', 'Python', 'C++', 'Qt'] },
  { group: 'Outils', icon: <Terminal />, items: ['Git', 'GitHub', 'VS Code'] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const email = 'ganhounsoanselme2@gmail.com';
  const phone = '+229 01 68 06 33 99';
  const wa = 'https://wa.me/2290168063399';

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#accueil" onClick={closeMenu}><span>ES</span><b>Enselme<span className="dot">.</span></b></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {['Accueil', 'À propos', 'Compétences', 'Projets', 'Formation', 'Contact'].map((item, i) =>
            <a key={item} href={['#accueil','#apropos','#competences','#projets','#formation','#contact'][i]} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href={`mailto:${email}`}>Me contacter <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="accueil">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> Étudiant en Génie logiciel · Ouvert aux opportunités</div>
            <p className="eyebrow">BONJOUR, JE SUIS</p>
            <h1>GANHOUNSO<br/><span>Enselme Sangivano</span><br/>Viwanou<span className="accent">.</span></h1>
            <h2>Développeur <em>Web & Mobile</em><br/>en formation Full-Stack</h2>
            <p className="hero-text">Je conçois et développe des interfaces web et j'apprends à construire des applications complètes, de l'interface utilisateur à la base de données.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#projets">Découvrir mes projets <ArrowUpRight size={17}/></a>
              <a className="btn secondary" href="/CV-Enselme.pdf" download="CV-GANHOUNSO-Enselme.pdf"><Download size={17}/> Télécharger mon CV</a>
              <a className="btn secondary" href={`mailto:${email}`}>Me contacter <Mail size={17}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/> Cotonou, Bénin</span><span><GraduationCap size={16}/> IFRI · 2ᵉ année</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="photo-frame">
              <img src="/portrait.webp" alt="Portrait de GANHOUNSO Enselme Sangivano Viwanou" />
              <div className="photo-caption"><span className="caption-icon"><Code2 size={17}/></span><span><b>Développeur en devenir</b><small>Curieux · Motivé · Passionné</small></span></div>
            </div>
            <div className="float-tag tag-one"><Code2 size={16}/> React</div>
            <div className="float-tag tag-two"><Database size={16}/> PHP · MySQL</div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          </div>
          <a className="scroll-cue" href="#apropos"><ArrowDown size={16}/> Faire défiler</a>
        </section>

        <section className="about section-wrap section" id="apropos">
          <div className="section-kicker">01 / À PROPOS</div>
          <div className="section-heading"><h2>Apprendre, construire<br/><span>et progresser.</span></h2><p>Le développement est pour moi un domaine où la curiosité se transforme en solutions concrètes.</p></div>
          <div className="about-grid">
            <div className="about-card"><span className="big-mark">“</span><p>Je suis étudiant en deuxième année de Génie logiciel à l'Institut de Formation et de Recherche en Informatique (IFRI), à Cotonou. Je développe progressivement mes compétences en programmation et en création d'applications web.</p><p>J'aime apprendre par la pratique, comprendre comment les technologies fonctionnent et travailler sur des projets qui me permettent d'évoluer.</p></div>
            <div className="facts">
              <div className="fact"><span>01</span><div><b>Formation</b><small>Génie logiciel · IFRI</small></div></div>
              <div className="fact"><span>02</span><div><b>Orientation</b><small>Développement Web & Mobile</small></div></div>
              <div className="fact"><span>03</span><div><b>Localisation</b><small>Cotonou, Bénin</small></div></div>
              <div className="fact"><span>04</span><div><b>Langue</b><small>Français</small></div></div>
              <a className="btn primary cv-about-btn" href="/CV-Enselme.pdf" download="CV-GANHOUNSO-Enselme.pdf"><Download size={16}/> Télécharger mon CV (PDF)</a>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section" id="competences">
          <div className="section-kicker">02 / COMPÉTENCES</div>
          <div className="section-heading"><h2>Mes outils<br/><span>de développement.</span></h2><p>Les technologies que j'étudie et que je mobilise dans mes exercices et projets.</p></div>
          <div className="skill-grid">
            {skills.map((s) => <article className="skill-card" key={s.group}><div className="skill-icon">{s.icon}</div><h3>{s.group}</h3><div className="chips">{s.items.map(x => <span key={x}>{x}</span>)}</div></article>)}
          </div>
          <p className="note">Les niveaux de maîtrise ne sont pas affichés afin de ne pas surestimer mes compétences.</p>
        </section>

        <section className="projects section-wrap section" id="projets">
          <div className="section-kicker">03 / PROJETS</div>
          <div className="section-heading"><h2>Ce que je<br/><span>construis.</span></h2><p>Un aperçu de mes réalisations et de mon apprentissage pratique.</p></div>
          <article className="project-card">
            <div className="project-art"><div className="browser-bar"><i></i><i></i><i></i><span>projet-authentification</span></div><div className="mock-login"><div className="mock-logo">ES<span>.</span></div><b>Bienvenue</b><small>Connectez-vous à votre espace</small><div className="mock-input">Adresse e-mail</div><div className="mock-input">Mot de passe</div><div className="mock-button">Se connecter</div></div><div className="project-code"><Code2 size={22}/><span>PHP&nbsp; + &nbsp;React</span></div></div>
            <div className="project-info"><span className="project-type">PROJET PERSONNEL / ACADÉMIQUE</span><h3>Plateforme d'authentification</h3><p>Projet de développement web permettant de mettre en pratique la création d'une interface utilisateur avec React et la mise en place d'une partie serveur avec PHP.</p><div className="chips"><span>React</span><span>PHP</span><span>Authentification</span></div><div className="project-status"><span className="status-dot"></span> Projet en apprentissage</div></div>
          </article>
          <div className="coming-soon"><Layers3 size={18}/> D'autres projets seront ajoutés au fur et à mesure de leur réalisation.</div>
        </section>

        <section className="education section-wrap section" id="formation">
          <div className="section-kicker">04 / FORMATION</div>
          <div className="section-heading"><h2>Mon parcours<br/><span>académique.</span></h2><p>Une formation orientée vers les bases de l'informatique, la programmation et le génie logiciel.</p></div>
          <div className="timeline"><div className="timeline-dot"></div><div className="timeline-content"><span className="date">2024 — 2027</span><h3>Génie logiciel · 2ᵉ année</h3><b>Institut de Formation et de Recherche en Informatique (IFRI)</b><p>Formation en cours. Développement progressif de compétences en programmation, bases de données et conception d'applications.</p><span className="current">FORMATION EN COURS</span></div></div>
        </section>

        <section className="services section-wrap section">
          <div className="section-kicker">05 / DOMAINES D'INTÉRÊT</div>
          <div className="section-heading"><h2>Les domaines<br/><span>qui me motivent.</span></h2><p>Les types de réalisations vers lesquels je souhaite développer mon expertise.</p></div>
          <div className="service-grid">
            <div className="service"><Globe2/><h3>Sites web</h3><p>Création de pages et interfaces web adaptées aux ordinateurs et aux mobiles.</p></div>
            <div className="service"><MonitorSmartphone/><h3>Applications web</h3><p>Conception d'interfaces dynamiques et découverte du développement full-stack.</p></div>
            <div className="service"><Database/><h3>Bases de données</h3><p>Organisation et manipulation de données avec MySQL et Supabase.</p></div>
            <div className="service"><Smartphone/><h3>Développement mobile</h3><p>Intérêt pour la conception d'expériences adaptées aux appareils mobiles.</p></div>
          </div>
        </section>

        <section className="contact section-wrap section" id="contact">
          <div className="contact-panel"><div className="section-kicker">06 / CONTACT</div><h2>Construisons quelque<br/><span>chose ensemble.</span></h2><p>Tu souhaites échanger à propos d'un projet, d'un stage ou d'une opportunité ? Je serai heureux de te lire.</p>
            <div className="contact-links"><a href={`mailto:${email}`}><Mail/><span><small>E-MAIL</small><b>{email}</b></span><ArrowUpRight/></a><a href={wa} target="_blank" rel="noreferrer"><Phone/><span><small>WHATSAPP / TÉLÉPHONE</small><b>{phone}</b></span><ArrowUpRight/></a><div className="contact-location"><MapPin/><span><small>LOCALISATION</small><b>Cotonou, Bénin</b></span></div></div>
            <a className="btn primary contact-btn" href={`mailto:${email}?subject=Prise%20de%20contact`}>M'envoyer un e-mail <Send size={16}/></a>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#accueil"><span>ES</span><b>Enselme<span className="dot">.</span></b></a><p>Conçu avec passion par GANHOUNSO Enselme Sangivano Viwanou.</p><a href="#accueil" className="back-top">Retour en haut ↑</a><small>© {new Date().getFullYear()} · Tous droits réservés.</small></footer>
    </>
  );
}

export default App;
