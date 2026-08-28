import { ArrowDownRight, ArrowUpRight, Braces, Cloud, Mail, Network, Radio, Router, ShieldCheck, Terminal } from "lucide-react";

const projects = [
  { number: "01", label: "NETWORK ENGINEERING", title: "Multi-site WAN Architecture", description: "Designed a secure enterprise WAN connecting multiple locations through segmented VLANs, resilient routing, and layered security controls.", tags: ["SD-WAN", "VLANs", "OSPF", "BGP", "HSRP"], icon: Network },
  { number: "02", label: "SECURITY ANALYSIS", title: "Incident & Phishing Analysis", description: "Investigated network evidence and spear-phishing indicators while documenting artifacts with a chain-of-custody mindset.", tags: ["CloudShark", "PCAP", "Threat Analysis", "Forensics"], icon: ShieldCheck },
  { number: "03", label: "IOT · AI · SECURITY", title: "Smart Rainwater System", description: "Built an ESP32-based system that captures, monitors, and classifies rainwater for domestic use using environmental sensors and AI-assisted recommendations.", tags: ["ESP32", "IoT", "Python", "OpenAI", "MySQL"], icon: Radio },
];

const capabilities = [
  { icon: ShieldCheck, title: "Cybersecurity", text: "Incident analysis, threat awareness, evidence handling, security-by-design" },
  { icon: Router, title: "Networks", text: "OSPF, BGP, HSRP, VLANs, DHCP, WAN design, Cisco environments" },
  { icon: Cloud, title: "Cloud & Systems", text: "Cloud service models, Linux fundamentals, IoT and connected systems" },
  { icon: Braces, title: "Development", text: "Python, C++, Java, JavaScript, React, SQL, HTML/CSS" },
];

const experience = [
  { period: "2026 — PRESENT", role: "Intern", company: "Infosys", detail: "Beginning my professional journey in a global technology environment." },
  { period: "2026 — 2027", role: "Student", company: "Apple Developer Academy · Naples", detail: "Expanding my practice through product development, collaboration, and innovation." },
  { period: "2024 — 2025", role: "Professional Experience", company: "Viva Aerobus · Tecnológico de Monterrey", detail: "Applied technical and analytical skills in collaborative, real-world settings." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="monogram" href="#home" aria-label="Go to home">CD<span>/</span>S</a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
        <a className="header-status" href="mailto:carolina.delossantos@outlook.com"><span /> Open to connect</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" /><div className="hero-signal hero-signal-one" aria-hidden="true" /><div className="hero-signal hero-signal-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><Terminal size={15} /> OPEN TO WORK · REMOTE · SECURITY & THREAT RESEARCH</p>
          <h1>Building resilient systems.<br /><span>Securing what connects us.</span></h1>
          <p className="hero-intro">I&apos;m Carolina de los Santos Resendiz, a Computer Science engineer focused on cybersecurity, network infrastructure, and secure digital systems.</p>
          <div className="hero-actions"><a className="primary-button" href="#work">Explore my work <ArrowDownRight size={18} /></a><a className="text-link" href="mailto:carolina.delossantos@outlook.com">Get in touch <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="hero-console" aria-label="Professional profile summary">
          <div className="console-bar"><i /><i /><i /><span>profile.sh</span></div>
          <div className="console-body"><p><b>$</b> whoami</p><p className="console-answer">Carolina de los Santos Resendiz</p><p><b>$</b> cat focus.txt</p><p className="console-answer">Cybersecurity<br />Network Engineering<br />Secure Development</p><p><b>$</b> status</p><p className="console-answer status-line"><span /> learning · building · securing</p></div>
        </div>
        <div className="scroll-note">SCROLL TO EXPLORE <span /></div>
      </section>

      <section className="section about" id="about">
        <div className="section-index">01 / ABOUT</div>
        <figure className="about-portrait">
          <img src="/carolina-profile.jpg" alt="Carolina de los Santos" />
          <figcaption><span /> CAROLINA DE LOS SANTOS</figcaption>
        </figure>
        <div className="about-copy"><p className="large-copy">I approach technology with a defender&apos;s mindset: understand the system, map the risk, then build with <em>security from the start.</em></p><div className="about-columns"><p>A graduate of Tecnológico de Monterrey with a B.S. in Computer Science and Technology, I enjoy turning complex technical problems into clear, dependable solutions.</p><p>My experience spans network architecture, security analysis, software development, IoT, and data. I&apos;m currently an intern at Infosys and a student at the Apple Developer Academy in Naples.</p></div></div>
      </section>

      <section className="section capabilities" id="skills">
        <div className="section-heading"><div><p className="section-index">02 / CORE CAPABILITIES</p><h2>Technical foundation</h2></div><p>Built across infrastructure, security, and software.</p></div>
        <div className="capability-grid">{capabilities.map(({ icon: Icon, title, text }, index) => <article className="capability-card" key={title}><div className="card-top"><Icon size={23} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="section work" id="work">
        <div className="section-heading"><div><p className="section-index">03 / SELECTED WORK</p><h2>Projects with purpose</h2></div><p>Systems designed to solve concrete technical and human problems.</p></div>
        <div className="project-list">{projects.map(({ number, label, title, description, tags, icon: Icon }) => <article className="project-row" key={title}><div className="project-number">{number}</div><div className="project-icon"><Icon size={30} /></div><div className="project-main"><p className="project-label">{label}</p><h3>{title}</h3><p>{description}</p><div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading"><div><p className="section-index">04 / EXPERIENCE</p><h2>Where I&apos;m growing</h2></div></div>
        <div className="timeline">{experience.map((item) => <article key={item.company}><p className="timeline-period">{item.period}</p><div className="timeline-dot" /><div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p className="timeline-detail">{item.detail}</p></div></article>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div><p className="section-index">05 / CONTACT</p><h2>Let&apos;s build something<br /><span>secure and meaningful.</span></h2></div>
        <div className="contact-side"><p>I&apos;m always glad to connect about cybersecurity, networks, technology, or new opportunities.</p><a className="primary-button" href="mailto:carolina.delossantos@outlook.com"><Mail size={18} /> Send me an email</a><div className="social-links"><a href="https://www.linkedin.com/in/carolinadlsantosr" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a><a href="https://github.com/carolinasntos" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a></div></div>
      </section>

      <footer><a className="monogram" href="#home">CD<span>/</span>S</a><p>Designed &amp; built by Carolina de los Santos</p><p>© 2026 · Mexico / Italy</p></footer>
    </main>
  );
}
