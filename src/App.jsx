
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowDown, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness, Check,
  ChevronRight, Code2, Download, ExternalLink, Github, GraduationCap,
  Linkedin, Mail, MapPin, Menu, Moon, Send, Sun, Terminal as TerminalIcon,
  X, Zap, Globe, Cpu, Database, Smartphone, Sparkles
} from "lucide-react";
import { profile, projects as curatedProjects, skillGroups } from "./data";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
};

function SectionHeading({ eyebrow, title, detail }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {detail && <p>{detail}</p>}
  </motion.div>;
}

function Terminal({ onClose }) {
  const [history, setHistory] = useState([
    { type: "system", text: "KISHOR.OS — interactive portfolio terminal" },
    { type: "system", text: 'Type "help" to see available commands.' }
  ]);
  const [value, setValue] = useState("");
  const commands = useMemo(() => ({
    help: "Available commands: about, skills, projects, contact, resume, clear",
    about: "Kishor C. — CSE (AI & ML) student at ATME College of Engineering, Mysore. Expected graduation: 2027.",
    skills: "Python · C · JavaScript · Dart · SQL · React.js · Flutter · FastAPI · Node.js · OpenCV · scikit-learn · PostgreSQL · AWS S3",
    projects: "Featured: Pixora, MotoMesh, IntelliSignal AI, Traffic Accident Severity Prediction, MYSITY MAP, Result Vault, Social Media Sentiment Analysis.",
    contact: `Email: ${profile.email} | GitHub: ${profile.github}`,
    resume: `Resume file: ${profile.resume} — use the Download Resume button on the page.`
  }), []);
  function runCommand(e) {
    e.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") setHistory([]);
    else setHistory(h => [...h, { type: "input", text: `visitor@kishor:~$ ${value}` }, { type: "output", text: commands[command] || `Command not found: ${command}. Type "help".` }]);
    setValue("");
  }
  return <motion.div className="terminal-window" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} role="dialog" aria-modal="true" aria-label="Interactive portfolio terminal">
    <div className="terminal-top"><div className="traffic"><i/><i/><i/></div><span><TerminalIcon size={14}/> kishor@portfolio — terminal</span><button onClick={onClose} aria-label="Close terminal"><X size={17}/></button></div>
    <div className="terminal-body" onClick={() => document.getElementById("terminal-input")?.focus()}>
      {history.map((line, i) => <p key={i} className={`term-${line.type}`}>{line.text}</p>)}
      <form onSubmit={runCommand} className="terminal-form"><label htmlFor="terminal-input">visitor@kishor:~$</label><input id="terminal-input" autoFocus value={value} onChange={e => setValue(e.target.value)} autoComplete="off" spellCheck="false" aria-label="Terminal command"/><span className="cursor"/></form>
    </div>
  </motion.div>;
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  return <motion.article className={`project-card ${project.featured ? "project-featured" : ""}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} transition={{ delay: index * .045 }}>
    <div className="project-card-top"><span className="project-icon">{project.icon}</span><span className="project-type">{project.type}</span><span className="project-number">0{index + 1}</span></div>
    <div className="project-copy"><h3>{project.name}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p></div>
    <div className="tag-list">{project.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div>
    <div className="project-actions">
      <a href={project.github} target="_blank" rel="noreferrer" className="text-link"><Github size={15}/> GitHub <ArrowUpRight size={14}/></a>
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-link">Live demo <ExternalLink size={14}/></a>}
      <button className="icon-button" onClick={() => setExpanded(v => !v)} aria-label={expanded ? "Collapse project details" : "Expand project details"}><ChevronRight size={17} className={expanded ? "rotate" : ""}/></button>
    </div>
    <AnimatePresence>{expanded && <motion.div className="project-extra" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p><strong>Project focus:</strong> {project.type}. Explore the repository for implementation details and current project status.</p></motion.div>}</AnimatePresence>
  </motion.article>;
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setStatus("");
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    setSending(true);
    try {
      if (service && template && key) {
        await emailjs.send(service, template, { from_name: form.name, reply_to: form.email, message: form.message }, key);
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        setStatus("fallback");
      }
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row">
      <label>Your name<input required minLength="2" maxLength="80" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe"/></label>
      <label>Email address<input required type="email" maxLength="120" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com"/></label>
    </div>
    <label>Message<textarea required minLength="10" maxLength="3000" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the opportunity or project..."/></label>
    <div className="form-bottom"><button className="button button-primary" type="submit" disabled={sending}>{sending ? "Sending..." : "Send message"} <Send size={16}/></button><span className="form-note">Usually replies by email</span></div>
    {status === "success" && <p className="form-status success"><Check size={15}/> Message sent successfully. Thank you!</p>}
    {status === "fallback" && <p className="form-status">Your email app should open with the message ready to send.</p>}
    {status === "error" && <p className="form-status error">Message could not be sent. Please email {profile.email} directly.</p>}
  </form>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("kishor-theme") || "dark");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubState, setGithubState] = useState("loading");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("kishor-theme", theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`)
      .then(r => { if (!r.ok) throw new Error("GitHub API unavailable"); return r.json(); })
      .then(data => { if (active) { setGithubRepos(Array.isArray(data) ? data : []); setGithubState("loaded"); } })
      .catch(() => { if (active) setGithubState("fallback"); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setTerminalOpen(v => !v); }
      if (e.key === "Escape") { setTerminalOpen(false); setMobileOpen(false); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const categories = ["All", "AI · Full stack", "AI · Computer vision", "Machine learning", "Mobile · Real time", "Mobile · Maps"];
  const displayedProjects = useMemo(() => {
    let list = [...curatedProjects];
    if (activeFilter !== "All") list = list.filter(p => p.type === activeFilter);
    if (githubRepos.length) {
      const byName = new Map(githubRepos.map(r => [r.name.toLowerCase(), r]));
      list = list.map(p => {
        const repoName = p.github?.split("/").pop()?.toLowerCase();
        const repo = byName.get(repoName);
        return repo ? { ...p, github: repo.html_url, stars: repo.stargazers_count, language: repo.language } : p;
      });
    }
    return list;
  }, [activeFilter, githubRepos]);

  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Kishor home"><span className="brand-mark">K<span>.</span></span><span>KISHOR<span className="brand-muted">/DEV</span></span></a>
      <nav className={`main-nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="theme-toggle" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <button className="terminal-trigger" onClick={() => setTerminalOpen(true)}><TerminalIcon size={15}/> <span>Terminal</span><kbd>⌘ K</kbd></button>
        <button className="mobile-menu" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-content">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot"/> OPEN TO INTERNSHIPS & OPPORTUNITIES</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .7 }}>Building intelligent<br/><span className="gradient-text">solutions through code.</span></motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7 }}>I'm <strong>Kishor C.</strong> — a CSE (AI & ML) student, developer, and technology enthusiast focused on turning ideas into useful digital experiences.</motion.p>
          <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}><a className="button button-primary" href="#projects">Explore projects <ArrowRight size={16}/></a><a className="button button-ghost" href={profile.resume} download="Kishor_C_Resume.pdf"><Download size={16}/> Download resume</a></motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}><span><MapPin size={14}/>{profile.location}</span><span className="meta-divider"/><span><GraduationCap size={15}/> Expected graduation · 2027</span></motion.div>
        </div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .9, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .2 }}>
          <div className="visual-grid"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>

          <div className="core-card profile-core-card">
            <div className="core-top">
              <span className="core-status"><i/> PROFILE ONLINE</span>
              <span className="core-dots">•••</span>
            </div>
            <img
              src="/Profile.jpeg"
              alt="Kishor C. - Software Developer"
              className="profile-photo"
            />
            <div className="core-name">KISHOR C.</div>
            <div className="core-role">DEVELOPER <span>×</span> AI ENTHUSIAST</div>
            <div className="core-line"/>
          </div>

          <div className="float-chip chip-python"><span>Py</span> Python</div>
          <div className="float-chip chip-ai"><Sparkles size={15}/> AI / ML</div>
          <div className="float-chip chip-react"><Code2 size={15}/> React</div>
          <div className="visual-caption">CREATING · LEARNING · BUILDING</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="stats-strip section-wrap" aria-label="Profile highlights">
        <div><strong>7.62</strong><span>CGPA · through semester 6</span></div><div><strong>07</strong><span>Projects listed</span></div><div><strong>2027</strong><span>Expected graduation</span></div><div><strong>AI + SWE</strong><span>Areas of focus</span></div>
      </section>

      <section className="content-section section-wrap" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Curious by nature. Builder by choice." detail="A little about my background, what I enjoy, and the way I approach technology."/>
        <div className="about-grid">
          <motion.div className="about-main panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="panel-label"><Sparkles size={15}/> THE PERSON BEHIND THE CODE</span>
            <h3>Turning curiosity into<br/><span className="gradient-text">working solutions.</span></h3>
            <p>{profile.intro}</p>
            <p>My work spans AI-powered ideas, mobile applications, web development, and practical machine learning. I value continuous learning, clear communication, and building with a purpose.</p>
            <div className="about-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.leetcode} target="_blank" rel="noreferrer"><Code2 size={16}/> LeetCode <ArrowUpRight size={13}/></a></div>
          </motion.div>
          <motion.div className="about-side" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="mini-panel"><div className="mini-icon"><Cpu/></div><div><h4>AI & Machine Learning</h4><p>Computer vision, NLP and predictive modelling</p></div></div>
            <div className="mini-panel"><div className="mini-icon"><Globe/></div><div><h4>Software Development</h4><p>Web, mobile and backend application development</p></div></div>
            <div className="mini-panel"><div className="mini-icon"><Zap/></div><div><h4>Problem Solving</h4><p>Learning through building and experimentation</p></div></div>
          </motion.div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with." detail="A snapshot of the languages, frameworks, platforms, and tools listed in my resume."/>
        <div className="skills-grid">{skillGroups.map((group, i) => <motion.div className="skill-card" key={group.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .05 }}><div className="skill-card-head"><span className="skill-index">0{i + 1}</span><h3>{group.name}</h3></div><div className="tag-list">{group.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div></motion.div>)}</div>
      </section>

      <section className="content-section section-wrap" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Things I've built." detail="A selection of projects exploring AI, real-time systems, mobile experiences, and machine learning."/>
        <div className="project-toolbar"><div className="filter-list">{categories.map(c => <button key={c} onClick={() => setActiveFilter(c)} className={activeFilter === c ? "filter active" : "filter"}>{c}</button>)}</div><span className="github-live"><span className={githubState === "loaded" ? "live-dot" : "muted-dot"}/>{githubState === "loaded" ? "GitHub synced" : "Resume projects"}</span></div>
        <div className="projects-grid">{displayedProjects.map((project, i) => <ProjectCard key={project.name} project={project} index={i}/>)}</div>
        <div className="projects-footnote"><Github size={15}/><span>{githubState === "loaded" ? `Connected to @${profile.githubUser}. Public repository links are checked against GitHub.` : "Project details and repository links are based on the supplied resume. GitHub details load when the API is available."}</span><a href={profile.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={13}/></a></div>
      </section>

      <section className="content-section section-wrap" id="education">
        <SectionHeading eyebrow="04 / BACKGROUND" title="Education & credentials." detail="The academic journey and certifications that support my technical foundation."/>
        <div className="education-grid"><div className="timeline">{profile.education.map((item, i) => <motion.div className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><div className="timeline-marker">{i === 0 ? <GraduationCap size={17}/> : <span/>}</div><div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div></motion.div>)}</div>
          <motion.div className="credentials panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="panel-label"><BriefcaseBusiness size={15}/> CERTIFICATIONS</span><h3>Learning beyond<br/>the classroom.</h3>{profile.certifications.map(c => <div className="credential-row" key={c}><span className="credential-check"><Check size={13}/></span><p>{c}</p></div>)}<div className="language-block"><span className="panel-label">LANGUAGES</span><div className="tag-list">{profile.languages.map(l => <span className="tag" key={l}>{l}</span>)}</div></div></motion.div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-heading"><SectionHeading eyebrow="05 / GET IN TOUCH" title="Have something in mind?" detail="I'm interested in connecting with people, learning about opportunities, and discussing ideas worth building."/></div>
        <div className="contact-grid"><motion.div className="contact-info" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><a className="contact-line" href={`mailto:${profile.email}`}><span className="contact-icon"><Mail/></span><span><small>EMAIL ME</small><strong>{profile.email}</strong></span><ArrowUpRight size={17}/></a><a className="contact-line" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin/></span><span><small>CONNECT ON LINKEDIN</small><strong>linkedin.com/in/kishornayak2006</strong></span><ArrowUpRight size={17}/></a><a className="contact-line" href={profile.github} target="_blank" rel="noreferrer"><span className="contact-icon"><Github/></span><span><small>EXPLORE MY CODE</small><strong>github.com/Kishornayak2006</strong></span><ArrowUpRight size={17}/></a><div className="contact-note"><span className="pulse-dot"/> Open to learning, collaboration & opportunities.</div></motion.div><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><ContactForm/></motion.div></div>
      </section>
    </main>

    <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">K<span>.</span></span><span>KISHOR<span className="brand-muted">/DEV</span></span></a><span>Designed & built by Kishor C. · © {new Date().getFullYear()}</span><a href="#home" className="back-top">Back to top ↑</a></footer>
    <AnimatePresence>{terminalOpen && <><motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setTerminalOpen(false)}/><Terminal onClose={() => setTerminalOpen(false)}/></>}</AnimatePresence>
  </div>;
}
