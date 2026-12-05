import React, {useMemo,useState} from "react";
import {ArrowUpRight,ArrowDownRight,ArrowRight,Code2,Globe2,BriefcaseBusiness,Palette,Sun,Moon,Menu,X,Check,AtSign,Send,Github,Linkedin,ExternalLink,Layers3,Zap} from "lucide-react";
import {profile} from "./siteConfig";

const skills=[
 {group:"Frontend",items:["HTML5","CSS3","JavaScript","React.js","Bootstrap"]},
 {group:"Backend",items:["PHP","Python","Node.js","Laravel"]},
 {group:"Database",items:["MySQL","PostgreSQL","MongoDB"]},
 {group:"Design & Tools",items:["Photoshop","Illustrator","Canva","CorelDRAW","GitHub","VS Code"]}
];
const jobs=[
 {company:"Jogja Fintech",role:"Software Engineer",date:"2022 — 2025",points:["Developed a web-based employee performance monitoring dashboard.","Built a centralized interface to make performance information easier to review.","Delivered an internal dashboard used by 30 company employees."],tags:["Software Engineering","Web Application","Dashboard"]},
 {company:"AIDA Digital & Travel",role:"Digital Designer & Web Developer",date:"2020 — 2022",points:["Created digital campaign designs for company marketing activities.","Worked on corporate website development and optimization.","Combined visual design and web implementation to support the company's digital presence."],tags:["Web Development","UI Design","Digital Campaign"]}
];
const projects = [
  {
    id: 1,
    title: "Employee Performance Dashboard",
    kind: "Professional Work",
    period: "2022 — 2025",
    type: "Internal business application",
    desc: "A web-based dashboard built to help monitor employee performance and make operational information easier to review.",
    work: "Software engineering · Dashboard development · Data management",
    stack: ["PHP", "JavaScript", "MySQL"],
    result: "Used by 30 employees across the company."
  },
  {
    id: 2,
    title: "Corporate Website Optimization",
    kind: "Professional Work",
    period: "2020 — 2022",
    type: "Corporate web presence",
    desc: "Corporate website development and optimization, supporting a clearer digital presence and company information experience.",
    work: "Web development · Website optimization · UI implementation",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    result: "Contributed to company website and digital campaign work."
  },
  {
    id: 3,
    title: "PeoplePulse — Employee Performance Dashboard",
    kind: "Portfolio Demo",
    period: "2026",
    type: "Interactive dashboard demonstration",
    desc: "A responsive employee analytics dashboard concept featuring performance indicators, employee records, department filtering, data visualization, and CSV export.",
    work: "Independent project · UI development · Data visualization · Front-end interactions",
    stack: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
    result: "Interactive portfolio demonstration using fictional sample data.",
    demoUrl: "/peoplepulse/index.html"
  }
];

const filters = ["All", "Professional Work", "Portfolio Demo"];
function Heading({eyebrow,title,desc}){return <div className="heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
export default function App(){
 const[dark,setDark]=useState(true),[menu,setMenu]=useState(false),[filter,setFilter]=useState("All"),[copied,setCopied]=useState(false),[form,setForm]=useState({name:"",email:"",message:""});
 const shown=useMemo(()=>filter==="All"?projects:projects.filter(p=>p.kind===filter),[filter]);
 const nav=[["About","#about"],["Experience","#experience"],["Skills","#skills"],["Projects","#projects"],["Contact","#contact"]];
 const copy=async()=>{if(profile.email.includes("YOUR_EMAIL"))return alert("Update your email in src/siteConfig.js first.");try{await navigator.clipboard.writeText(profile.email);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{location.href="mailto:"+profile.email}};
 const send=e=>{e.preventDefault();if(profile.email.includes("YOUR_EMAIL"))return alert("Update your email in src/siteConfig.js first.");let subject=encodeURIComponent("Portfolio enquiry from "+form.name),body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`};
 return <div className={dark?"app dark":"app light"}><div className="glow g1"/><div className="glow g2"/>
 <header className="topbar"><a className="brand" href="#home"><b>IP</b> {profile.brand}<span>.</span></a><nav className={menu?"nav open":"nav"}>{nav.map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Let's talk ↗</a></nav><div className="top-actions"><button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><button className="icon-btn mobile" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div></header>
 <main>
 <section className="hero wrap" id="home">
    <div className="hero-copy">
        <div className="availability">
            <i/> OPEN TO REMOTE OPPORTUNITIES
        </div>
        <div className="kicker">FRONT-END DEVELOPER <span>·</span> SOFTWARE ENGINEER</div>
            <h1>Building digital<br/>experiences with<br/><em>purpose & precision.</em></h1>
            <p className="intro">I'm {profile.name}, a developer and digital designer with 5+ years of experience in web development, software solutions, and UI/UX design. I turn business needs into practical, user-focused digital experiences.</p>
        <div className="actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a><a className="btn ghost" href="#contact">Get in touch <ArrowDownRight size={16}/></a><a className="btn ghost" href={profile.cv} download>Download CV <ArrowDownRight size={16}/></a></div>
        <div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn</a></div>
        <div className="meta"><span><Globe2 size={14}/>{profile.location}</span><span><BriefcaseBusiness size={14}/>5+ years experience</span></div>
    </div>
    <div className="hero-photo">
        <div className="profile-image-wrapper">
            <img src="/images/imam-profile.png" alt="Imam Puji Santoso" />
        </div>
    </div>
 <div className="visual"><div className="orbit o1"/><div className="orbit o2"/><div className="profile-card"><div className="card-top">PROFILE / 001 <i/></div><div className="monogram">{profile.initials}<span>.</span></div><h3>{profile.name}</h3><p>Front-End Developer · Software Engineer</p><hr/><div className="stat"><span>EXPERIENCE</span><b>05+ YEARS</b></div><div className="stat"><span>CORE FOCUS</span><b>WEB & SOFTWARE</b></div><div className="stat"><span>WORK STYLE</span><b>REMOTE READY</b></div><div className="card-foot"><Code2 size={14}/> BUILD · IMPROVE · DELIVER</div></div><div className="float f1"><Code2 size={15}/> Development</div><div className="float f2"><Palette size={15}/> Design thinking</div></div><a className="scroll" href="#about">— SCROLL TO EXPLORE</a>
 </section>

 <section className="wrap section" id="about"><Heading eyebrow="01 / ABOUT ME" title={<>Engineering mindset.<br/><span>Creative perspective.</span></>}/><div className="about-grid"><div className="about-copy"><p className="lead">I combine <strong>front-end development, software engineering, and user-focused design</strong> to build practical digital solutions.</p><p>With over five years of professional experience, I have worked on corporate websites, digital campaign materials, and internal business applications. At Jogja Fintech, I contributed to an employee performance monitoring dashboard implemented for 30 employees.</p><p>My background spans responsive interface development, backend technologies, database management, and visual communication. I value clear problem-solving, maintainable implementation, and useful experiences for end users.</p></div><div className="facts">{[["01","Software development","Web applications & business tools"],["02","Digital experience","Responsive interfaces & usability"],["03","Visual communication","Design assets & campaign materials"],["04","Continuous learning","Exploring tools and better workflows"]].map(x=><div className="fact" key={x[0]}><span>{x[0]}</span><div><b>{x[1]}</b><small>{x[2]}</small></div></div>)}</div></div></section>

 <section className="wrap section" id="experience"><Heading eyebrow="02 / EXPERIENCE" title={<>Where I've <span>made an impact.</span></>} desc="A snapshot of my professional journey and contributions."/><div className="timeline">{jobs.map((j,i)=><article className="job" key={j.company}><div className="job-index">0{i+1}</div><div className="job-card"><div className="job-head"><div><h3>{j.role}</h3><h4>{j.company}</h4></div><time>{j.date}</time></div><ul>{j.points.map(p=><li key={p}>{p}</li>)}</ul><div className="tags">{j.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div></section>

 <section className="wrap section" id="skills"><Heading eyebrow="03 / TOOLKIT" title={<>Technologies I <span>work with.</span></>} desc="A practical toolkit across development, data, and design."/><div className="skills">{skills.map((s,i)=><article className="skill" key={s.group}><div><small>0{i+1}</small><h3>{s.group}</h3></div><div className="skill-tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div><p className="note"><Zap size={14}/> Technologies listed reflect tools and technologies from my professional background.</p></section>

 <section className="wrap section" id="projects"><div className="project-heading"><Heading eyebrow="04 / SELECTED WORK" title={<>Work that <span>speaks.</span></>} desc="Selected professional contributions from web development and software engineering."/></div><div className="filters">{filters.map(f=><button className={filter===f?"selected":""} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="projects">{shown.map(p=><article className="project" key={p.id}><div className={`art art${p.id}`}><span>PROJECT / 0{p.id}</span><label>{p.kind}</label>{(p.id===1 || p.id===3)?<div className="dashboard-preview"><div className="dash-top"><b>Performance overview</b><i>● LIVE</i></div><div className="dash-stats"><span><small>EMPLOYEES</small><b>30</b></span><span><small>REPORTS</small><b>—</b></span><span><small>OVERVIEW</small><b>TEAM</b></span></div><div className="dash-bottom"><div className="dash-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="dash-list"><b/><b/><b/></div></div></div>:<div><Globe2 size={48}/></div>}</div><div className="project-content"><div className="project-meta"><span>{p.type}</span><span>{p.period}</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="contribution"><small>MY CONTRIBUTION</small>{p.work}</div><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
 <div className="outcome">
  <ArrowUpRight size={14}/>
  {p.result}
</div>

{p.demoUrl && (
  <a
    className="project-link"
    href={p.demoUrl}
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Live Dashboard
    <ExternalLink size={14}/>
  </a>
)}</div></article>)}</div><p className="disclaimer">Professional work is described at a high level to respect workplace confidentiality. The dashboard graphic is an illustrative portfolio mockup, not a screenshot of the original production application.</p></section>

 <section className="wrap section" id="education"><Heading eyebrow="05 / EDUCATION" title={<>Learning is a <span>foundation.</span></>}/><div className="education"><div className="edu-icon"><BriefcaseBusiness/></div><div><small>BACHELOR'S DEGREE · 2020</small><h3>Bachelor of Informatics</h3><p>Universitas Jenderal Achmad Yani Yogyakarta</p></div><time>2020</time></div></section>

 <section className="wrap section contact-section" id="contact"><div className="contact-panel"><div><small className="eyebrow">06 / LET'S CONNECT</small><h2>Have a project<br/>or opportunity<br/><em>in mind?</em></h2><p>I'm open to discussing software engineering roles, web development projects, and remote opportunities with teams around the world.</p><div className="contact-actions"><button className="btn primary" onClick={copy}>{copied?<Check size={16}/>:<AtSign size={16}/>} {copied?"Email copied":"Copy email address"}</button><a className="btn ghost" href={profile.cv} download>Download CV <ArrowDownRight size={16}/></a></div><div className="social"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn ↗</a></div></div><form onSubmit={send}><h3>Send a message</h3><p>Submitting opens your default email app with the message prepared.</p><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label><label>Message<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me about the opportunity..."/></label><button className="btn primary submit">Prepare email <Send size={15}/></button></form></div></section>
 </main><footer className="wrap footer"><a className="brand" href="#home"><b>IP</b> {profile.brand}<span>.</span></a><span>Designed & developed with purpose.</span><span>© {new Date().getFullYear()} {profile.name}</span></footer></div>
}