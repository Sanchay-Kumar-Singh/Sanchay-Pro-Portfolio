import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Mail, Menu, X, Sparkles, Code2, Layers3, BrainCircuit, Database, ExternalLink, GraduationCap, Trophy, Phone, BriefcaseBusiness } from 'lucide-react'


const projects = [
  {
    n: '01',
    title: 'Code Editor',
    type: 'Frontend · Developer tools',
    desc: 'A lightweight browser code editor with a clean workspace for writing and previewing HTML, CSS, and JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/project7.webp',
    live: 'https://sanchay-code-editor.vercel.app/',
    source: 'https://github.com/Sanchay-Kumar-Singh/Code_Editor-Bulid-Using-JavaScript'
  },
  {
    n: '02',
    title: 'LLaMA AI Chat',
    type: 'AI · Conversational apps',
    desc: 'An AI chat interface powered by LLaMA for context-aware responses, built for a focused and approachable chat experience.',
    stack: ['React', 'LLaMA API', 'CSS'],
    image: '/images/project1.webp',
    live: 'https://llama-ai-using-react-js.vercel.app/',
    source: 'https://github.com/Sanchay-Kumar-Singh/Llama-Ai_Using_React_Js'
  },
  {
    n: '03',
    title: 'AI-Powered SaaS',
    type: 'AI · Product studio',
    desc: 'A suite of AI tools for resume analysis, article and blog writing, image generation, and background removal.',
    stack: ['React', 'Gemini', 'PostgreSQL', 'Clerk'],
    image: '/images/project4.webp',
    live: 'https://intellicore-ai-dusky.vercel.app/',
    source: 'https://github.com/Sanchay-Kumar-Singh/AI-Powered_SaaS_Web_App_Using-PERN_STACK'
  },
  {
    n: '04',
    title: 'Finance & Expense Tracker',
    type: 'Fintech · MERN',
    desc: 'A finance dashboard for managing income and expenses, with transaction analytics and budget insights.',
    stack: ['React', 'Express', 'MongoDB', 'JWT'],
    image: '/images/project2.webp',
    live: 'https://finance-expense-beta.vercel.app/',
    source: 'https://github.com/Sanchay-Kumar-Singh/Finance-Expense_Tracker_Web_App_Using-MERN_STACK'
  },
  {
    n: '05',
    title: 'TrackPath',
    type: 'Career tech · MERN',
    desc: 'A job search workspace to organize applications, keep company details together, and follow each application’s progress.',
    stack: ['React', 'Node.js', 'MongoDB', 'JWT'],
    image: '/images/project9.webp',
    live: 'https://track-path-job-application-tracking-kappa.vercel.app/login',
    source: 'https://github.com/Sanchay-Kumar-Singh/TrackPath-Job_Application_Tracking_System-Using-MERN-Stack'
  },
  {
    n: '06',
    title: 'Blog Platform',
    type: 'Full stack · Publishing',
    desc: 'A responsive publishing platform to create, manage, and explore posts with authentication and database-backed APIs.',
    stack: ['React', 'Tailwind', 'Express', 'MongoDB'],
    image: '/images/project6.webp',
    live: 'https://blog-platform-4l1r.vercel.app/',
    source: 'https://github.com/Sanchay-Kumar-Singh/Blog-Platform'
  }
  // {
  //   n: '07',
  //   title: 'Real-Time News',
  //   type: 'Frontend · APIs',
  //   desc: 'A responsive news reader with live API content, searchable stories, and category filters.',
  //   stack: ['JavaScript', 'REST API', 'Search'],
  //   image: '/images/project8.webp',
  //   live: 'https://news-website-build-using-javascript.vercel.app/',
  //   source: 'https://github.com/Sanchay-Kumar-Singh/Real-Time-News-Website_Using_Javascript'
  // }
];
const skills = [
  { icon: Code2, title: 'Frontend', text: 'HTML5 · CSS3 · JavaScript · React · Redux Toolkit · Tailwind CSS · Responsive UI' },
  { icon: Database, title: 'Backend & data', text: 'Node.js · Express · REST APIs · MongoDB · MySQL · PostgreSQL · Redis · JWT' },
  { icon: BrainCircuit, title: 'AI & machine learning', text: 'LLMs · LangChain · RAG · FAISS · Hugging Face · Prompt Engineering · Scikit-learn · NumPy · Pandas' },
  { icon: Layers3, title: 'Languages & tools', text: 'Java · Python · SQL · Git · Docker · Postman · Vercel · VS Code' },
]
const credentials = [
  { title: 'Gen AI & LLMs', issuer: 'SRDT Pvt. Ltd. · Jul 2025', image: '/images/cert-ai.webp' },
  { title: 'TCS iON Young Professional', issuer: 'TCS iON Career Edge · Apr 2025', image: '/images/cert-tcs.webp' },
  { title: 'Data Science', issuer: 'IBM · Sep 2024', image: '/images/cert-data.webp' },
  { title: 'Java Programming', issuer: 'Coding Ninjas · Apr 2024', image: '/images/cert-java.webp' },
]
const rise = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } }

function App() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
const links = [['Work', '#work'], ['About', '#about'], ['Journey', '#journey'], ['Contact', '#contact']]
  return <div className="site-shell">
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <a href="#top" className="brand" aria-label="Sanchay home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">Sanchay Kumar Singh<small>Developer · India</small></span></a>
      <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={label} href={href}>{label}</a>)}<a className="nav-cta" onClick={() => setOpen(false)} href="#contact">Let’s talk <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="eyebrow"><span className="status-dot"/> OPEN TO BUILDING WHAT’S NEXT</motion.div>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12, duration: .7 }}>
            I make the<br/><span className="serif-word">internet</span> more<br/>useful<span className="period">.</span>
          </motion.h1>
          <motion.p className="hero-intro" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .34, duration: .7 }}>Hey, I’m <strong>Sanchay</strong> — a full-stack developer from India turning thoughtful ideas into useful digital products.</motion.p>
          <motion.div className="hero-actions" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}><a className="button-primary" href="#work">Explore selected work <ArrowDownRight size={17}/></a><a className="text-link" href="/Sanchay_Kumar_Singh_Resume_2026.pdf" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15}/></a></motion.div>
          <div className="hero-foot"><span>NOIDA, INDIA</span><span>AVAILABLE FOR SELECT PROJECTS <i>↗</i></span></div>
        </div>
        <motion.div className="hero-art hero-portrait-art" initial={reduce ? false : { opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .25, duration: .9, ease: [.2, .8, .2, 1] }}>
          <div className="art-top"><span>BUILD / LEARN / REPEAT</span><Sparkles size={17}/></div>
          <div className="portrait-stage"><div className="portrait-halo"/><img className="hero-portrait" src="/images/sanchay-profile.webp" alt="Sanchay Kumar Singh"/><div className="portrait-caption"><span>FULL-STACK<br/>DEVELOPER</span><span className="caption-star">✳</span></div></div>
          <div className="art-bottom"><span className="tiny-star">✳</span><span>CURIOUS BY DEFAULT<br/><b>MAKER BY NATURE</b></span><span className="art-index">NOIDA · INDIA</span></div>
          <span className="floating-tag tag-react">React.js <i>↗</i></span><span className="floating-tag tag-node">AI + FULL STACK <i>↗</i></span>
        </motion.div>
        <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="work" className="work section-wrap">
        <motion.div className="section-heading" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div><div className="eyebrow">A FEW THINGS I’VE MADE</div><h2>Selected <span className="serif-word">work</span><sup>04</sup></h2></div><p>Small teams, real problems, and a healthy amount of<br className="desktop-only"/> curiosity. Here are a few recent builds.</p></motion.div>
        <div className="project-grid">{projects.map((p, i) => <motion.article className="project-card" key={p.n} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: (i % 2) * .08 }}>
          <a className="project-art project-image-art" href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} live demo`}><img src={p.image} alt={`${p.title} project preview`} loading="lazy"/><span className="project-number">PROJECT / {p.n}</span><span className="project-open"><ArrowUpRight size={19}/></span></a>
          <div className="project-meta"><span>{p.type}</span><span><i className="live-dot"/> LIVE</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="project-tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href={p.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14}/></a><a href={p.source} target="_blank" rel="noreferrer">Source code <Code2 size={14}/></a></div>
        </motion.article>)}</div>
        <a className="all-work" target="_blank" rel="noreferrer" href="https://github.com/Sanchay-Kumar-Singh?tab=repositories">More projects on GitHub <ArrowUpRight size={16}/></a>
      </section>

      <section id="about" className="about section-wrap"><motion.div className="about-note" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div className="eyebrow">A LITTLE ABOUT ME</div><div className="note-card"><div className="note-symbol">✳</div><p>Curious about the problem. Careful with the details. Focused on the finish.</p><span>HOW I LIKE TO BUILD</span><div className="note-doodle">↗</div></div><div className="about-portrait-mini"><img src="/images/sanchay-profile.webp" alt="Sanchay in formal attire"/><div><strong>Sanchay Kumar Singh</strong><span>Computer Science Engineer · 2026</span></div></div></motion.div>
        <motion.div className="about-copy" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><h2>Curious mind.<br/><span className="serif-word">Builder’s</span> hands.</h2><p className="about-lead">I’m Sanchay, a Computer Science Engineering graduate focused on building scalable, responsive, and user-centered web applications.</p><p>I work across the stack, from React interfaces to REST APIs and data models. I’ve built AI-powered SaaS products, finance tools, and full-stack apps, and explored LLM workflows with LangChain, RAG, FAISS, and Hugging Face. I enjoy turning real-world problems into software that feels clear and useful.</p><div className="about-details"><div><small>BASED IN</small><strong>Noida, Uttar Pradesh</strong></div><div><small>EDUCATION</small><strong>B.Tech · CSE · 2022–2026</strong></div></div></motion.div>
      </section>

      <section id="journey" className="journey section-wrap"><motion.div className="section-heading" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div><div className="eyebrow">THE PATH SO FAR</div><h2>Learning by <span className="serif-word">doing</span></h2></div><span className="toolkit-aside">Good work grows from<br/>strong fundamentals.</span></motion.div><div className="journey-grid"><motion.article className="journey-card" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}><div className="journey-icon"><BriefcaseBusiness size={19}/></div><div className="journey-overline">EXPERIENCE <span>JUL 2025</span></div><h3>Gen AI & Deep Learning LLM Model Bootcamp Trainee</h3><strong className="journey-org">SRDT Pvt. Ltd. <i>·</i> Lucknow, India</strong><p>Hands-on training in generative AI and LLM application development. Built a product manual Q&A system with LangChain, FAISS, Hugging Face embeddings, and Groq API, improving answer relevance by 30% and cutting manual lookup time by 40%.</p><div className="project-tags"><span>Python</span><span>LLMs</span><span>RAG</span><span>LangChain</span><span>FAISS</span></div></motion.article><motion.article className="journey-card education-card" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}><div className="journey-icon"><GraduationCap size={19}/></div><div className="journey-overline">EDUCATION <span>NOV 2022 — JUN 2026</span></div><h3>Bachelor of Technology</h3><strong className="journey-org">Computer Science & Engineering</strong><p>Shri Ramswaroop Memorial College of Engineering and Management, Lucknow</p><div className="education-score"><span>CGPA</span><b>7.69<small> / 10</small></b></div></motion.article></div></section>

      <section className="toolkit section-wrap"><motion.div className="section-heading toolkit-heading" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div><div className="eyebrow">TOOLS IN MY CORNER</div><h2>Built to <span className="serif-word">make</span></h2></div><span className="toolkit-aside">A practical toolkit for<br/>ideas that ship.</span></motion.div><div className="skill-grid">{skills.map(({icon: Icon, title, text}, i) => <motion.div className="skill-card" key={title} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} transition={{ delay: i * .08 }}><div className="skill-icon"><Icon size={19}/></div><h3>{title}</h3><p>{text}</p><span className="skill-arrow">↗</span></motion.div>)}</div></section>

      <section className="proof section-wrap"><motion.div className="section-heading" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div><div className="eyebrow">MILESTONES & CREDENTIALS</div><h2>Progress, <span className="serif-word">in practice</span></h2></div><span className="toolkit-aside">A few markers from<br/>the learning journey.</span></motion.div><div className="achievement-grid"><motion.a className="achievement-card" href="https://leetcode.com/u/Sanchay_Kumar_Singh/" target="_blank" rel="noreferrer" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}><Trophy size={18}/><strong>285<span>+</span></strong><b>LeetCode problems</b><small>Top 5% global ranking · 2024–present</small><ArrowUpRight className="achievement-arrow" size={16}/></motion.a><motion.div className="achievement-card" variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }}><Code2 size={18}/><strong>7,908</strong><b>TCS CodeVita 2025</b><small>Among 146,922 global participants</small></motion.div></div><div className="certificate-grid">{credentials.map((item, i) => <motion.article className="certificate-card" key={item.title} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: i * .07 }}><img src={item.image} alt={`${item.issuer} certificate`} loading="lazy"/><div><h3>{item.title}</h3><p>{item.issuer}</p></div><ExternalLink size={15}/></motion.article>)}</div></section>

      <section id="contact" className="contact section-wrap"><motion.div className="contact-inner" initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}><div className="eyebrow"><span className="status-dot"/> GOT A GOOD ONE?</div><h2>Let’s make<br/>something <span className="serif-word">matter.</span></h2><a className="contact-mail" href="mailto:sanchaysingh62425@gmail.com">sanchaysingh62425@gmail.com <ArrowUpRight size={20}/></a><div className="contact-bottom"><p>Have an idea, a challenge, or just want to say hello?<br/>My inbox is open.</p><a className="button-primary" href="mailto:sanchaysingh62425@gmail.com">Start a conversation <ArrowRight size={16}/></a></div><div className="contact-socials"><a href="tel:+919555943828"><Phone size={15}/> +91 95559 43828</a><a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/sanchay-kumar-singh-a48155297/"><ExternalLink size={15}/> LinkedIn</a><a target="_blank" rel="noreferrer" href="https://leetcode.com/u/Sanchay_Kumar_Singh/"><Code2 size={15}/> LeetCode</a></div></motion.div></section>
    </main>
    <footer className="footer section-wrap"><a href="#top" className="brand"><span className="brand-mark">S<span>.</span></span><span className="brand-name">Sanchay Kumar Singh<small>Built with curiosity in India</small></span></a><div className="socials"><a target="_blank" rel="noreferrer" href="https://github.com/Sanchay-Kumar-Singh" aria-label="GitHub"><Code2 size={17}/></a><a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/sanchay-kumar-singh-a48155297" aria-label="LinkedIn"><ExternalLink size={17}/></a><a href="mailto:sanchaysingh62425@gmail.com" aria-label="Email"><Mail size={17}/></a></div><span className="copyright">© 2027 SANCHAY KUMAR SINGH <i>·</i> MADE WITH INTENTION</span><a className="back-top" href="#top">BACK TO TOP ↑</a></footer>
  </div>
}

export default App
