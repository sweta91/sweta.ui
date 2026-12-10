'use client';

import { useEffect, useState } from 'react';
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher, { type Language } from './LanguageSwitcher';
import { translate } from './translations';


import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  MonitorSmartphone,
  Palette,
  X,
  Sparkles,
} from 'lucide-react';



const skillGroups = [
  { title: 'Frontend development', icon: Code2, skills: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'jQuery', 'TypeScript fundamentals'] },
  { title: 'UI engineering', icon: Palette, skills: ['Responsive design', 'Pixel-perfect implementation', 'Figma', 'Accessibility', 'Flexbox & Grid', 'Tailwind CSS', 'Bootstrap', 'BEM'] },
  
{
  title: 'Tools & platforms',
  icon: MonitorSmartphone,
  skills: [
    'Git',
    'GitHub',
    'Vercel',
    'WordPress',
    'REST API integration',
    'VS Code',
    'Supabase',
    'PostgreSQL',
    'Database workflows',
    'Payment Integration',
    'Razorpay',
  ],
},
  { title: 'AI & integrations', icon: Sparkles, skills: ['OpenAI API integration', 'AI-powered interfaces', 'AI agent workflows', 'Generative AI', 'Prompt engineering', 'AI-assisted development', 'Google Stitch'] },
];
const assetPrefix =
  process.env.NODE_ENV === "production" ? "/sweta.ui" : "";
const projects = [
  {
    number: '01',
    name: 'Pulseboard',
    type: 'SaaS analytics dashboard · Next.js',
    description:
      'A functional SaaS analytics dashboard featuring revenue insights, KPI comparisons, customer management, transaction tracking and date filters. Integrated with Supabase and PostgreSQL.',
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    status: 'Live',
    tone: 'teal',
    href: 'https://pulse-dashboard-saas.vercel.app/',
    image: `${assetPrefix}/images/pulsesaas.png`,
  },
  {
    number: '02',
    name: 'MediBook',
    type: 'Healthcare · Next.js',
    description:
      'A healthcare appointment platform concept with doctor discovery, specialty filters, doctor profiles and appointment booking flows.',
    tags: ['Next.js', 'React', 'TypeScript', 'SCSS'],
    status: 'In development',
    tone: 'blue',
    href: 'https://medibook-healthcare-platform.vercel.app/',
    image:  `${assetPrefix}/images/medibook.png`,
  },
  {
    number: '03',
    name: 'CarePilot AI',
    type: 'AI-powered healthcare assistant · Next.js',
    description:
      'An AI-enabled healthcare experience exploring conversational workflows and OpenAI integration, with a focus on clear, user-friendly response presentation and practical frontend interactions.',
    tags: ['Next.js', 'React', 'OpenAI API', 'AI Integration'],
    status: 'In development',
    tone: 'blue',
    href: 'https://carepilot-ai-ten.vercel.app/',
    image: `${assetPrefix}/images/care-ai.png`,
  },
  {
    number: '04',
    name: 'NEXORA 2027',
    type: 'Technology conference · Event website',
    description:
      'A fictional technology conference website concept featuring original event branding, speaker and agenda content, venue information, event imagery and a demo registration experience.',
    tags: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Event UI'],
    status: 'Live demo',
    tone: 'blue',
    href: 'https://nexora-ai-2027.vercel.app/',
    image: `${assetPrefix}/images/nexora.png`,
  },
  {
    number: '05',
    name: 'Personal portfolio',
    type: 'Personal brand · Web',
    description:
      'A portfolio focused on frontend engineering, UI craft, selected work and professional experience.',
    tags: ['React', 'Next.js', 'UI design'],
    status: 'Redesigning',
    tone: 'teal',
    href: 'https://sweta91.github.io/sweta.ui/',
    image: `${assetPrefix}/images/portfolio.png`,
  },
];

const experience = [
  {
    role: 'Senior UI Developer / Frontend Engineer',
    period: '10+ years of experience',
    description: 'Creating responsive, scalable web interfaces and translating product requirements and design systems into polished user experiences. Focused on frontend engineering, UI quality, usability and maintainable components.',
  },
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-language');
    if (saved && ['en', 'es', 'fr', 'de', 'zh'].includes(saved)) setLanguage(saved as Language);
  }, []);
  const changeLanguage = (next: Language) => {
    setLanguage(next);
    window.localStorage.setItem('portfolio-language', next);
  };
  const t = (text: string) => translate(language, text);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span>SWETA<span className="muted">.PATIL</span></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
  {['About','Experience','Skills','Work','Contact'].map(item => (
    <a
      key={item}
      href={`#${item.toLowerCase()}`}
      onClick={closeMenu}
    >
      {t(item)}
    </a>
  ))}
   <ThemeSwitcher />
   <LanguageSwitcher language={language} onChange={changeLanguage} />
  <a className="nav-cta" href="mailto:swetapatil.work@gmail.com">
    {t("Let's talk")} <ArrowUpRight size={15}/>
  </a>
</nav>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> {t("AVAILABLE FOR OPPORTUNITIES")} <span className="eyebrow-line"/></div>
          <p className="hero-kicker">{t("Hello, I’m Sweta Patil")}</p>
          <h1>{t("I build digital")}<br/><span className="gradient-text">{t("experiences")}</span><br/>{t("that feel right.")}</h1>
          <p className="hero-description">
            {t("Senior UI Developer & Frontend Engineer with ")}
            <strong>{t("10+ years of experience")}</strong>
            {t(" turning complex ideas into intuitive, responsive and high-performing web experiences.")}
          </p>
          <div className="hero-actions"><a className="button button-primary" href="#work">{t("Explore my work")} <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contact">{t("Get in touch")} <ArrowDownRight size={17}/></a></div>
          <div className="hero-meta"><span><b>10+</b> {t("years building for the web")}</span><span className="meta-divider"/><span><b>UI × Engineering</b> {t("my sweet spot")}</span></div>
        </div>

        <div className="hero-visual" aria-label="Decorative frontend engineering graphic">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>

<div className="code-window">
  <div className="window-bar">
    <span />
    <span />
    <span />
    <small>sweta.tsx</small>
  </div>

 
<div className="code-content">
  <p><i>01</i> <em>const</em> developer = {'{'}</p>
  <p><i>02</i> &nbsp;name: <b>&apos;Sweta Patil&apos;</b>,</p>
  <p><i>03</i> &nbsp;role: <b className="skill-highlight">&apos;Senior Frontend Engineer&apos;</b>,</p>
  <p><i>04</i> &nbsp;experience: <b className="skill-highlight">&apos;10+ years&apos;</b>,</p>
  <p><i>05</i> &nbsp;coreSkills: [</p>
  <p><i>06</i> &nbsp;&nbsp;<b className="skill-highlight">&apos;React.js&apos;</b>, <b className="skill-highlight">&apos;Next.js&apos;</b>,</p>
  <p><i>07</i> &nbsp;&nbsp;<b className="skill-highlight">&apos;JavaScript&apos;</b>, <b className="skill-highlight">&apos;TypeScript&apos;</b>,</p>
  <p><i>08</i> &nbsp;&nbsp;<b>&apos;HTML5&apos;</b>, <b>&apos;CSS3&apos;</b>, <b>&apos;SCSS&apos;</b>,</p>
  <p><i>09</i> &nbsp;&nbsp;<b>&apos;Tailwind CSS&apos;</b>, <b>&apos;Ant Design&apos;</b>,</p>
  <p><i>10</i> &nbsp;&nbsp;<b>&apos;Responsive UI&apos;</b>, <b>&apos;UI/UX Engineering&apos;</b>,</p>
  <p><i>11</i> &nbsp;&nbsp;<b>&apos;Component Architecture&apos;</b>,</p>
  <p><i>12</i> &nbsp;&nbsp;<b>&apos;REST API Integration&apos;</b>,</p>
  <p><i>13</i> &nbsp;&nbsp;<b>&apos;Supabase&apos;</b>, <b>&apos;PostgreSQL&apos;</b>,</p>
  <p><i>14</i> &nbsp;&nbsp;<b>&apos;Payment Integration&apos;</b>,</p>
  <p><i>15</i> &nbsp;&nbsp;<b className="skill-highlight">&apos;OpenAI API&apos;</b>, <b className="skill-highlight">&apos;AI Integration&apos;</b>,</p>
  <p><i>16</i> &nbsp;&nbsp;<b>&apos;Prompt Engineering&apos;</b>,</p>
  <p><i>17</i> &nbsp;&nbsp;<b>&apos;Git&apos;</b>, <b>&apos;Figma&apos;</b>, <b>&apos;Performance Optimization&apos;</b></p>
  <p><i>18</i> &nbsp;],</p>
  <p><i>19</i> &nbsp;currentlyBuilding: <b className="skill-highlight">&apos;CarePilot AI&apos;</b>,</p>
  <p><i>20</i> &nbsp;focus: <b>&apos;Scalable, user-first digital products&apos;</b></p>
  <p><i>21</i> {'}'}</p>
  <p className="code-cursor"><i>22</i> <span /></p>
</div>

</div>

          <div className="float-chip chip-react"><span>⚛</span> React</div><div className="float-chip chip-next">▲ Next.js</div><div className="float-chip chip-ui"><Palette size={15}/> UI craft</div>
          <div className="visual-caption"><span className="caption-line"/> {t("Thoughtful design. Solid code.")}</div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-icon"><ArrowDownRight size={15}/></span> {t("SCROLL TO EXPLORE")}</a>
      </section>

      <section className="section wrap" id="about">
        <div className="section-heading"><p className="eyebrow">{t("01 / A LITTLE ABOUT ME")}</p><h2>{t("Design-minded.")}<br/><span className="muted">{t("Engineering-led.")}</span></h2></div>
        <div className="about-grid"><div className="about-lead"><p className="large-copy"> 
          {t("I sit at the intersection of ")}
          <span className="accent">{t("clean code")}</span>, 
          {t("thoughtful UX and the details that make a product feel effortless.")}</p>
          </div><div className="about-detail"><p>{t("I’m a Senior UI Developer with over a decade of experience creating accessible, responsive and scalable interfaces. I enjoy collaborating with design and product teams, solving real user problems and bringing thoughtful visual systems to life.")}</p><p>{t("My work blends strong frontend fundamentals with React and Next.js development, practical UI/UX thinking, hands-on OpenAI API integration, AI-powered application workflows and a continuous curiosity for emerging tools.")}</p><div className="about-links"><a href="https://github.com/sweta91" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/sweta-patil-a5711a69/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div></div></div>
      </section>

      <section className="section section-alt" id="experience"><div className="wrap"><div className="section-heading row-heading"><div><p className="eyebrow">{t("02 / THE JOURNEY")}</p><h2>{t("Experience &")}<br/><span className="muted">{t("impact.")}</span></h2></div><p className="heading-note">{t("A decade of turning requirements into reliable, human-friendly interfaces.")}</p></div><div className="timeline">{experience.map((item, i) => <div className="timeline-item" key={item.role}><div className="timeline-marker">0{i+1}</div><div className="timeline-main"><div className="timeline-top"><h3>{t(item.role)}</h3><span>{item.period}</span></div><p>{t(item.description)}</p></div><BriefcaseBusiness className="timeline-icon" size={22}/></div>)}</div></div></section>

      <section className="section wrap" id="skills"><div className="section-heading row-heading"><div><p className="eyebrow">{t("03 / MY TOOLKIT")}</p><h2>{t("Tools I use to")}<br/><span className="muted">{t("make it happen.")}</span></h2></div><p className="heading-note">{t("A practical mix of frontend foundations, modern frameworks and design sensibility.")}</p></div><div className="skills-grid">{skillGroups.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-count">{String(group.skills.length).padStart(2,'0')} {t("SKILLS")}</span></div><h3>{t(group.title)}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>})}</div></section>

      <section className="section section-alt" id="work">
  <div className="wrap">
    <div className="section-heading row-heading">
      <div>
        <p className="eyebrow">{t("04 / SELECTED WORK")}</p>
        <h2>
          {t("Some things I")}
          <br />
          <span className="muted">{t("been building.")}</span>
        </h2>
      </div>

      <p className="heading-note">
        {t("A selection of hands-on projects that show my approach to product UI and frontend development.")}
      </p>
    </div>

    <div className="projects-grid">
      {projects.map((project) => (
        <article
          className={`project-card ${project.tone}`}
          key={project.number}
        >
          {/* Project Preview Image */}
          <div className="project-art">
            <span className="project-number">/{project.number}</span>

            <img
              src={project.image}
              alt={`${t(project.name)} project preview`}
              className="project-preview-image"
              loading="lazy"
            />

            <span className="project-status">
              {t(project.status)}
            </span>
          </div>

          {/* Project Details */}
          <div className="project-info">
            <p className="project-type">{t(project.type)}</p>

            <div className="project-title-row">
              <h3>{t(project.name)}</h3>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t("Open")} ${t(project.name)}`}
              >
                <ArrowUpRight size={19} />
              </a>
            </div>

            <p className="project-description">
              {t(project.description)}
            </p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{t(tag)}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

    
<section className="section wrap" id="learning">
  <div className="learning-card">
    <div>
      <p className="eyebrow">{t("05 / ALWAYS LEARNING")}</p>
      <h2>
        {t("Curiosity keeps")}<br />
        <span className="muted">{t("the code fresh.")}</span>
      </h2>
      <p>
       {t("Continuously growing across modern frontend architecture, React, Next.js, OpenAI integration, AI application workflows and Scrum fundamentals.")}
      </p>
    </div>

    <div className="learning-list">
      <div>
        <span>01</span>
        <b>{t("React – Basic & Advanced")}</b>
        <small>Coursera</small>
      </div>

      <div>
        <span>02</span>
        <b>{t("Generative AI: Prompt Engineering Basics")}</b>
        <small>{t("Certification completed")}</small>
      </div>

      <div>
        <span>03</span>
        <b>{t("Modern frontend development")}</b>
        <small>{t("Hands-on project learning")}</small>
      </div>

      <div>
        <span>04</span>
        <b>{t("Scrum Basic Certification")}</b>
        <small>{t("Certification completed")}</small>
      </div>
    </div>
  </div>
</section>


      
<section className="contact-section" id="contact">
  <div className="wrap contact-inner">
    <p className="eyebrow">{t("06 / WHAT’S NEXT?")}</p>

    <h2>
      {t("Have a good")}<br />
      {t("project in")} <span className="gradient-text">{t("mind?")}</span>
    </h2>

    <p className="contact-copy">
      {t("I'm open to Senior UI Developer, Frontend Engineer and UI Lead opportunities. Let's make something meaningful.")}
    </p>

    <a
      className="button button-primary contact-button"
      href="mailto:swetapatil.work@gmail.com"
    >
      {t("Say hello")} <ArrowUpRight size={17} />
    </a>

    <div className="contact-bottom">
      <span>{t("Vadodara, India · Open to opportunities")}</span>

      <div className="social-links">
        <a
          href="https://github.com/sweta91"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github />
        </a>

        <a
          href="https://www.linkedin.com/in/sweta-patil-a5711a69/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Linkedin />
        </a>

        <a
          href="https://www.behance.net/swetapatil"
          target="_blank"
          rel="noreferrer"
          aria-label="Behance"
          title="Behance"
        >
          <Palette />
        </a>

        <a
          href="https://promptbase.com/profile/swetapatil"
          target="_blank"
          rel="noreferrer"
          aria-label="PromptBase"
          title="PromptBase"
        >
          <Sparkles />
        </a>

        <a
          href="mailto:swetapatil.work@gmail.com"
          aria-label="Email"
          title="Email"
        >
          <Mail />
        </a>
      </div>
    </div>
  </div>
</section>

      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">S</span><span>SWETA<span className="muted">.PATIL</span></span></a><span>{t("Designed with intention. Built with care.")}</span><a href="#home">{t("BACK TO TOP ↑")}</a></footer>
    </main>
  );
}
