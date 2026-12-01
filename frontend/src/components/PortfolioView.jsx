import { useMemo, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Globe2, X } from "lucide-react";

function PortfolioLinks({ links = {} }) {
  return (
    <div className="portfolio-socials">
      {links.website && <a href={links.website} target="_blank" rel="noreferrer" aria-label="Website"><Globe2 size={17} /></a>}
      {links.linkedin && <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>}
      {links.github && <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>}
      {links.twitter && <a href={links.twitter} target="_blank" rel="noreferrer" aria-label="Social profile"><ArrowUpRight size={17} /></a>}
    </div>
  );
}

function ProjectCard({ project, index, minimal = false }) {
  return (
    <article className={`folio-project ${minimal ? "folio-project-minimal" : ""}`}>
      <a className={`folio-project-image tone-${index % 3}`} href={project.projectLink || project.githubLink || "#work"} target={project.projectLink || project.githubLink ? "_blank" : undefined} rel="noreferrer"
        style={project.projectImage ? { backgroundImage: `url(${project.projectImage})` } : undefined}>
        {!project.projectImage && <span>{String(index + 1).padStart(2, "0")}</span>}
        {project.projectImage && <span className="sr-only">{project.title}</span>}
      </a>
      <div className="folio-project-copy">
        <p className="folio-project-tech">{project.technologies?.join(" · ") || "Selected project"}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="folio-project-actions">
          {project.projectLink && <a href={project.projectLink} target="_blank" rel="noreferrer">View live <ArrowUpRight size={15} /></a>}
          {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer">Source <Github size={15} /></a>}
        </div>
      </div>
    </article>
  );
}

function PortfolioHistory({ portfolio, compact = false }) {
  const { experience = [], education = [] } = portfolio;
  if (!experience.length && !education.length) return null;
  return (
    <section className={`folio-history ${compact ? "folio-history-compact" : ""}`}>
      {experience.length > 0 && <div><p className="folio-eyebrow">Experience</p>{experience.map((item, index) => <article key={`${item.company}-${index}`}><span>{item.period}</span><div><h3>{item.role}</h3><p>{item.company}</p>{!compact && item.description && <small>{item.description}</small>}</div></article>)}</div>}
      {education.length > 0 && <div><p className="folio-eyebrow">Education</p>{education.map((item, index) => <article key={`${item.institution}-${index}`}><span>{item.year}</span><div><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}</div>}
    </section>
  );
}

function Portrait({ portfolio, username }) {
  return <div className="folio-portrait">{portfolio.profileImage ? <img src={portfolio.profileImage} alt={`${portfolio.name || username} portrait`} /> : <span>{(portfolio.name || username || "F").slice(0, 1).toUpperCase()}</span>}</div>;
}

function Editorial({ portfolio, projects, username }) {
  return <>
    <section className="folio-editorial-hero">
      <div className="folio-intro">
        <p className="folio-location">{portfolio.location && <><MapPin size={14} />{portfolio.location}</>}</p>
        <p className="folio-eyebrow">Independent talent · {new Date().getFullYear()}</p>
        <h1>{portfolio.name || username}</h1>
        <h2>{portfolio.headline || "Independent professional"}</h2>
        <p className="folio-bio">{portfolio.bio || "Creative work, considered details, and measurable results."}</p>
        <PortfolioLinks links={portfolio.socialLinks} />
      </div>
      <Portrait portfolio={portfolio} username={username} />
    </section>
    {portfolio.skills?.length > 0 && <section className="folio-section"><p className="folio-eyebrow">What I bring</p><div className="folio-skills">{portfolio.skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>}
    {projects.length > 0 && <section className="folio-section" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">A few things I’ve made</p><h2>Selected work<span> ({String(projects.length).padStart(2, "0")})</span></h2></div><p>Thoughtful work, built to make a difference.</p></div><div className="folio-project-grid">{projects.map((project, index) => <ProjectCard key={project._id || project.title} project={project} index={index} />)}</div></section>}
    <PortfolioHistory portfolio={portfolio} />
  </>;
}

function Studio({ portfolio, projects, username }) {
  return <>
    <section className="folio-studio-hero">
      <div className="folio-studio-meta"><span>Portfolio / {username}</span><span>{portfolio.location || "Available worldwide"}</span></div>
      <div className="folio-studio-intro">
        <div><p className="folio-eyebrow">Creative partner · {portfolio.location || "Independent"}</p><h1>{portfolio.name || username}<i>.</i></h1><h2>{portfolio.headline || "Designing what’s next."}</h2></div>
        <Portrait portfolio={portfolio} username={username} />
      </div>
      <div className="folio-studio-bottom"><p>{portfolio.bio || "I turn complex ideas into useful, beautiful digital experiences."}</p><PortfolioLinks links={portfolio.socialLinks} /></div>
    </section>
    {projects.length > 0 && <section className="folio-section folio-studio-work" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Selected projects / 2022—{new Date().getFullYear()}</p><h2>Work that works.</h2></div></div><div className="folio-studio-projects">{projects.map((project, index) => <ProjectCard key={project._id || project.title} project={project} index={index} />)}</div></section>}
    {portfolio.skills?.length > 0 && <section className="folio-section folio-studio-skills"><p className="folio-eyebrow">My toolkit</p><div className="folio-skills">{portfolio.skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>}
    <PortfolioHistory portfolio={portfolio} />
  </>;
}

function Minimal({ portfolio, projects, username }) {
  return <>
    <section className="folio-minimal-hero">
      <p className="folio-eyebrow">Portfolio · {portfolio.location || "Available worldwide"}</p>
      <h1>{portfolio.name || username}</h1>
      <h2>{portfolio.headline || "Independent professional"}</h2>
      <p>{portfolio.bio || "A little introduction to the work I do and the people I work with."}</p>
      <PortfolioLinks links={portfolio.socialLinks} />
      {portfolio.profileImage && <Portrait portfolio={portfolio} username={username} />}
    </section>
    {portfolio.skills?.length > 0 && <section className="folio-section folio-minimal-skills"><p className="folio-eyebrow">Expertise</p><div className="folio-skills">{portfolio.skills.map((skill, index) => <span key={skill}><i>{String(index + 1).padStart(2, "0")}</i>{skill}</span>)}</div></section>}
    {projects.length > 0 && <section className="folio-section folio-minimal-work" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Archive / Selected projects</p><h2>Work</h2></div></div><div>{projects.map((project, index) => <ProjectCard key={project._id || project.title} project={project} index={index} minimal />)}</div></section>}
    <PortfolioHistory portfolio={portfolio} compact />
  </>;
}

function CreativeDesigner({ portfolio, projects, username }) {
  return <>
    <section className="creative-hero"><div><p className="folio-eyebrow">Independent visual creative · {portfolio.location}</p><h1>{portfolio.name || username}<span>✳</span></h1><h2>{portfolio.headline}</h2><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div><Portrait portfolio={portfolio} username={username}/><span className="creative-sticker">IDEAS<br/>IN FULL<br/>COLOR</span></section>
    <section className="creative-skill-row"><span>MY CREATIVE TOOLKIT</span>{portfolio.skills?.slice(0,6).map(skill=><b key={skill}>{skill}</b>)}</section>
    <section className="folio-section creative-work" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Selected experiments & client briefs</p><h2>Work with feeling.</h2></div></div><div className="creative-project-grid">{projects.map((project,index)=><ProjectCard key={project._id||project.title} project={project} index={index}/>)}</div></section>
    <PortfolioHistory portfolio={portfolio}/>
  </>;
}

function ModernUX({ portfolio, projects, username }) {
  return <>
    <section className="ux-hero"><div className="ux-index"><span>PRODUCT DESIGNER</span><span>{portfolio.location}</span></div><h1>{portfolio.name || username}<br/><em>designs for people.</em></h1><div className="ux-hero-bottom"><p>{portfolio.bio}</p><Portrait portfolio={portfolio} username={username}/></div><PortfolioLinks links={portfolio.socialLinks}/></section>
    <section className="folio-section ux-process"><p className="folio-eyebrow">How I work</p><div><article><span>01</span><h3>Understand</h3><p>Research the people, context, and constraints.</p></article><article><span>02</span><h3>Explore</h3><p>Prototype options and test the important assumptions.</p></article><article><span>03</span><h3>Refine</h3><p>Turn the strongest direction into a usable system.</p></article></div></section>
    <section className="folio-section" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Selected case studies</p><h2>From question to experience.</h2></div></div><div className="ux-case-studies">{projects.map((project,index)=><article key={project._id||project.title}><div className="ux-case-image" style={project.projectImage?{backgroundImage:`url(${project.projectImage})`}:undefined}><span>0{index+1}</span></div><div><p className="folio-eyebrow">{project.category||"Product design"} · {project.technologies?.slice(0,2).join(" / ")}</p><h3>{project.title}</h3><p>{project.description}</p><a href={project.projectLink||"#work"}>Explore the case study <ArrowUpRight size={15}/></a></div></article>)}</div></section>
    {portfolio.skills?.length>0&&<section className="folio-section"><p className="folio-eyebrow">Tools & capabilities</p><div className="folio-skills">{portfolio.skills.map((skill)=><span key={skill}>{skill}</span>)}</div></section>}<PortfolioHistory portfolio={portfolio}/>
  </>;
}

function FullStack({ portfolio, projects, username }) {
  return <>
    <section className="code-hero"><div className="code-topline"><span>OPEN TO BUILDING WHAT’S NEXT</span><span>{portfolio.location}</span></div><div className="code-grid"><div><p className="folio-eyebrow">FULL STACK · MERN</p><h1>{portfolio.name || username}<span>_</span></h1><h2>{portfolio.headline}</h2><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div><div className="code-window"><div><i/><i/><i/><span>profile.js</span></div><pre><b>const</b> builder = {"{"}{"\n"}  <em>focus</em>: <strong>"human-first"</strong>,{"\n"}  <em>stack</em>: [<strong>"React"</strong>,{"\n"}    <strong>"Node"</strong>, <strong>"MongoDB"</strong>],{"\n"}  <em>status</em>: <strong>"building"</strong>{"\n"}{"}"};</pre></div></div></section>
    <section className="code-skills"><p>TOOLKIT <span>({portfolio.skills?.length||0})</span></p><div>{portfolio.skills?.map((skill,index)=><span key={skill}><i>{String(index+1).padStart(2,"0")}</i>{skill}</span>)}</div></section>
    <section className="folio-section code-work" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Shipped & shaped</p><h2>Selected builds</h2></div><span className="code-counter">{String(projects.length).padStart(2,"0")} PROJECTS</span></div><div className="code-projects">{projects.map((project,index)=><article key={project._id||project.title}><div className="code-project-top"><span>0{index+1} / PRODUCT</span><span>↗</span></div><h3>{project.title}</h3><p>{project.description}</p><div>{project.technologies?.map(tag=><span key={tag}>{tag}</span>)}</div>{project.githubLink&&<a href={project.githubLink} target="_blank" rel="noreferrer">SOURCE <Github size={14}/></a>}</article>)}</div></section>
    <PortfolioHistory portfolio={portfolio}/>
  </>;
}

function FreelancerStudio({ portfolio, projects, username }) {
  return <>
    <section className="freelancer-hero"><div className="freelancer-kicker"><span>INDEPENDENT CREATIVE PRACTICE</span><span>{portfolio.location}</span></div><div className="freelancer-heading"><div><h1>{portfolio.name || username}<sup>®</sup></h1><p>{portfolio.headline}</p></div><Portrait portfolio={portfolio} username={username}/></div><div className="freelancer-bio"><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div></section>
    {portfolio.services?.length>0&&<section className="folio-section freelancer-services"><p className="folio-eyebrow">What I can help with</p><div>{portfolio.services.map((service,index)=><article key={service}><span>0{index+1}</span><h3>{service}</h3><ArrowUpRight size={18}/></article>)}</div></section>}
    <section className="folio-section" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">A few recent collaborations</p><h2>Selected projects</h2></div></div><div className="freelancer-projects">{projects.map((project,index)=><ProjectCard key={project._id||project.title} project={project} index={index}/>)}</div></section>
    <div className="freelancer-cta"><p>HAVE A GOOD ONE IN MIND?</p><h2>Let’s make it real.</h2><a href={`mailto:${portfolio.contactInformation?.email||""}`}>Start a project <ArrowUpRight size={17}/></a></div><PortfolioHistory portfolio={portfolio}/>
  </>;
}

function ModernGlass({ portfolio, projects, username }) {
  return <>
    <section className="glass-hero"><div className="glass-orb orb-one"/><div className="glass-orb orb-two"/><div className="glass-profile"><div><p className="folio-eyebrow">CREATIVE · {portfolio.location}</p><h1>{portfolio.name||username}</h1><h2>{portfolio.headline}</h2><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div><Portrait portfolio={portfolio} username={username}/></div><div className="glass-floating-tag">✦ &nbsp; Available for select work</div></section>
    <section className="folio-section glass-skill-section"><p className="folio-eyebrow">What I work with</p><div className="folio-skills">{portfolio.skills?.map((skill)=><span key={skill}>{skill}</span>)}</div></section>
    <section className="folio-section" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">A selection of recent work</p><h2>Built with intention.</h2></div></div><div className="glass-projects">{projects.map((project,index)=><ProjectCard key={project._id||project.title} project={project} index={index}/>)}</div></section><PortfolioHistory portfolio={portfolio}/>
  </>;
}

function Photography({ portfolio, projects, username }) {
  const categories = useMemo(()=>["All",...new Set(projects.map((project)=>project.category||"Photography"))],[projects]);
  const [active,setActive]=useState("All");
  const [lightbox,setLightbox]=useState(null);
  const filtered=active==="All"?projects:projects.filter((project)=>(project.category||"Photography")===active);
  return <>
    <section className="photo-hero"><div className="photo-topline"><span>IMAGE MAKER / {portfolio.location}</span><span>AVAILABLE FOR SELECT ASSIGNMENTS</span></div><h1>{portfolio.name||username}<span>’s</span><br/>visual journal</h1><div className="photo-intro"><p>{portfolio.bio}</p><Portrait portfolio={portfolio} username={username}/></div><PortfolioLinks links={portfolio.socialLinks}/></section>
    <section className="photo-gallery-section" id="work"><div className="photo-gallery-head"><div><p className="folio-eyebrow">A collection of moments</p><h2>Photographs</h2></div><div className="photo-filters" role="group" aria-label="Filter photos">{categories.map((item)=><button type="button" className={active===item?"active":""} key={item} onClick={()=>setActive(item)}>{item}</button>)}</div></div><div className="photo-masonry">{filtered.map((project,index)=><button type="button" className={`photo-tile tile-${index%4}`} key={project._id||project.title} onClick={()=>setLightbox(project)}>{project.projectImage&&<img src={project.projectImage} alt={project.title} loading="lazy"/>}<span><small>{project.category||"Photography"}</small><strong>{project.title}</strong></span></button>)}</div></section>
    {portfolio.services?.length>0&&<section className="photo-services"><p>COMMISSIONS</p><div>{portfolio.services.map((item)=><span key={item}>{item}</span>)}</div><a href={`mailto:${portfolio.contactInformation?.email||""}`}>Discuss a shoot <ArrowUpRight size={15}/></a></section>}
    {lightbox&&<div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={()=>setLightbox(null)}><button type="button" aria-label="Close image" onClick={()=>setLightbox(null)}><X/></button>{lightbox.projectImage&&<img src={lightbox.projectImage} alt={lightbox.title}/>}<div><span>{lightbox.category}</span><strong>{lightbox.title}</strong><p>{lightbox.description}</p></div></div>}
  </>;
}

function Student({ portfolio, projects, username }) {
  return <>
    <section className="student-hero"><div className="student-topline"><span>CURIOUS MIND · {portfolio.location}</span><span>OPEN TO OPPORTUNITIES</span></div><div className="student-intro"><div><span className="student-wave">HELLO, WORLD! 👋</span><h1>I’m {portfolio.name||username}.</h1><h2>{portfolio.headline}</h2><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div><Portrait portfolio={portfolio} username={username}/></div></section>
    <section className="student-education"><p className="folio-eyebrow">Currently learning</p>{portfolio.education?.map((item,index)=><article key={index}><span>{item.year}</span><div><h2>{item.degree}</h2><p>{item.institution}</p></div></article>)}</section>
    {portfolio.certifications?.length>0&&<section className="folio-section"><p className="folio-eyebrow">Certificates & learning</p><div className="student-certificates">{portfolio.certifications.map((item,index)=><article key={item}><span>0{index+1}</span>{item}</article>)}</div></section>}
    <section className="folio-section" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Things I’ve been making</p><h2>Academic & personal projects</h2></div></div><div className="student-projects">{projects.map((project,index)=><ProjectCard key={project._id||project.title} project={project} index={index}/>)}</div></section>
    {portfolio.skills?.length>0&&<section className="folio-section"><p className="folio-eyebrow">Things I’m learning</p><div className="folio-skills">{portfolio.skills.map(skill=><span key={skill}>{skill}</span>)}</div></section>}
    <div className="student-cta"><span>01 / NEXT CHAPTER</span><h2>Let’s learn something<br/>great together.</h2><a href={`mailto:${portfolio.contactInformation?.email||""}`}>Say hello <ArrowUpRight size={16}/></a></div>
  </>;
}

function DigitalMarketing({ portfolio, projects, username }) {
  const metrics=projects.flatMap((project)=>project.sampleMetrics||[]).slice(0,4);
  return <>
    <section className="marketing-hero"><div className="marketing-kicker"><span>STRATEGY · CONTENT · GROWTH</span><span>{portfolio.location}</span></div><h1>{portfolio.name||username}<br/><em>turns signals into stories.</em></h1><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></section>
    {metrics.length>0&&<section className="marketing-metrics"><p>ILLUSTRATIVE DEMO DATA · NOT VERIFIED RESULTS</p><div>{metrics.map((metric,index)=><article key={`${metric.label}-${index}`}><span>{metric.label}</span><strong>{metric.value}</strong></article>)}</div></section>}
    {portfolio.services?.length>0&&<section className="folio-section marketing-services"><p className="folio-eyebrow">What I do</p><div>{portfolio.services.map((service,index)=><article key={service}><span>0{index+1}</span>{service}<ArrowUpRight size={16}/></article>)}</div></section>}
    <section className="folio-section marketing-campaigns" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Campaign thinking, in practice</p><h2>Selected case studies</h2></div></div><div>{projects.map((project,index)=><article key={project._id||project.title}><div className="campaign-image" style={project.projectImage?{backgroundImage:`url(${project.projectImage})`}:undefined}><span>0{index+1}</span></div><div><p className="folio-eyebrow">{project.category||"Campaign strategy"}</p><h3>{project.title}</h3><p>{project.description}</p>{project.sampleMetrics&&<div className="campaign-metrics">{project.sampleMetrics.map((metric)=><span key={metric.label}><small>{metric.label}</small><strong>{metric.value}</strong></span>)}</div>}<p className="campaign-disclaimer">Illustrative sample metrics for demonstration only.</p></div></article>)}</div></section>
    <PortfolioHistory portfolio={portfolio}/>
  </>;
}

function Executive({ portfolio, projects, username }) {
  return <>
    <section className="executive-hero"><div className="executive-label"><span>LEADERSHIP PROFILE</span><span>{portfolio.location}</span></div><div className="executive-intro"><div><p className="folio-eyebrow">Building teams. Moving ideas forward.</p><h1>{portfolio.name||username}</h1><h2>{portfolio.headline}</h2><p>{portfolio.bio}</p><PortfolioLinks links={portfolio.socialLinks}/></div><Portrait portfolio={portfolio} username={username}/></div></section>
    {portfolio.achievements?.length>0&&<section className="executive-highlights"><p>SELECTED HIGHLIGHTS</p><div>{portfolio.achievements.map((item,index)=><article key={item}><span>0{index+1}</span>{item}</article>)}</div></section>}
    <PortfolioHistory portfolio={portfolio}/>
    <section className="folio-section executive-cases" id="work"><div className="folio-section-heading"><div><p className="folio-eyebrow">Selected initiatives</p><h2>Case studies</h2></div></div>{projects.map((project,index)=><article key={project._id||project.title}><span>0{index+1}</span><div><p className="folio-eyebrow">{project.category||"Strategic initiative"}</p><h3>{project.title}</h3><p>{project.description}</p></div><a href={project.projectLink||"#work"}>Read overview <ArrowUpRight size={15}/></a></article>)}</section>
    <div className="executive-contact"><span>OPEN TO CONVERSATION</span><a href={`mailto:${portfolio.contactInformation?.email||""}`}>Start a conversation <ArrowUpRight size={16}/></a></div>
  </>;
}

const templateLayouts = {
  "editorial":{id:"editorial",alias:"editorial",component:Editorial},
  "elegant-professional":{id:"elegant-professional",alias:"editorial",component:Editorial},
  "studio":{id:"studio",alias:"studio",component:Studio},
  "premium-dark":{id:"premium-dark",alias:"studio",component:Studio},
  "minimal":{id:"minimal",alias:"minimal",component:Minimal},
  "minimal-developer":{id:"minimal-developer",alias:"minimal",component:Minimal},
  "creative-designer":{id:"creative-designer",component:CreativeDesigner},
  "modern-ux":{id:"modern-ux",component:ModernUX},
  "fullstack-developer":{id:"fullstack-developer",component:FullStack},
  "freelancer-studio":{id:"freelancer-studio",component:FreelancerStudio},
  "modern-glass":{id:"modern-glass",component:ModernGlass},
  "photography":{id:"photography",component:Photography},
  "student-fresher":{id:"student-fresher",component:Student},
  "digital-marketing":{id:"digital-marketing",component:DigitalMarketing},
  "executive":{id:"executive",component:Executive}
};

export default function PortfolioView({ portfolio, projects = [], username, preview = false, demo = false }) {
  const template = templateLayouts[portfolio.template] || templateLayouts.editorial;
  const Layout = template.component;
  const templateClasses = `portfolio-${template.id}${template.alias ? ` portfolio-${template.alias}` : ""}${preview ? " is-preview" : ""}`;
  return (
    <main className={`portfolio-view ${templateClasses}`} style={{ "--accent": portfolio.theme?.accent || "#b8664e", "--folio-bg": portfolio.theme?.background || "#f6f3eb" }}>
      {demo && <div className="demo-banner"><span>DEMO PROFILE</span><span>{portfolio.demoLabel || "Fictional portfolio content, created for product demonstration."}</span><a href="/demo-portfolios">Explore all examples <ArrowUpRight size={13}/></a></div>}
      {!preview && <header className="folio-topbar"><a className="folio-wordmark" href="/">folio<span>.</span></a><span>Independent portfolio</span>{portfolio.contactInformation?.email && <a className="folio-contact" href={`mailto:${portfolio.contactInformation.email}`}>Let’s talk <ArrowUpRight size={15} /></a>}</header>}
      <div className="folio-content">
        <Layout portfolio={portfolio} projects={projects} username={username} />
      </div>
      {!preview && <footer className="folio-footer"><div><strong>{portfolio.name || username}</strong><span>{portfolio.headline || "Independent professional"}</span></div>{portfolio.contactInformation?.email && <a href={`mailto:${portfolio.contactInformation.email}`}>Start a conversation <ArrowUpRight size={15} /></a>}<small>Made with FreelanceFolio</small></footer>}
    </main>
  );
}
