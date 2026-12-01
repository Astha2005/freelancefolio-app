import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Eye, LoaderCircle, Search, Smartphone, X } from "lucide-react";
import api from "../api";
import AppShell from "../components/AppShell";
import Logo from "../components/Logo";
import PortfolioView from "../components/PortfolioView";
import { demoPortfolios } from "../data/demoPortfolios";
import { portfolioTemplates } from "../data/portfolioTemplates";

const categories = ["All", ...new Set(portfolioTemplates.map((template) => template.category))];

export default function Templates({ user, logout }) {
  const [portfolio, setPortfolio] = useState(user ? null : demoPortfolios[0]);
  const [projects, setProjects] = useState(user ? [] : demoPortfolios[0].projects);
  const [busy, setBusy] = useState("");
  const [previewId, setPreviewId] = useState("");
  const [previewMode, setPreviewMode] = useState("desktop");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    api.get("/portfolio/me")
      .then(({ data }) => {
        if (!active) return;
        setPortfolio({ ...data.portfolio, name:user.name });
        setProjects(data.projects || []);
      })
      .catch((err) => { if (active) setError(err.response?.data?.message || "Unable to load your portfolio styles"); });
    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    if (!previewId) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPreviewId("");
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [previewId]);

  const visibleTemplates = useMemo(() => portfolioTemplates.filter((template) => {
    const matchesCategory = category === "All" || template.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${template.name} ${template.description} ${template.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const selectedTemplateId = portfolio?.template || "fullstack-developer";

  const select = async (template) => {
    if (!user) return false;
    setBusy(template.id);
    setError("");
    setNotice("");
    try {
      const { data } = await api.put("/portfolio/me", {
        template:template.id,
        theme:{ accent:template.accent, background:template.background }
      });
      setPortfolio((current) => ({ ...current, ...data, name:user.name }));
      setNotice(`${template.name} is now your active portfolio design.`);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Could not apply this template. Please try again.");
      return false;
    } finally {
      setBusy("");
    }
  };

  const openPreview = (template) => {
    setPreviewMode("desktop");
    setPreviewId(template.id);
  };

  const content = <>
    <div className="templates-heading">
      <div><p className="overline">Portfolio design studio · {portfolioTemplates.length} layouts</p><h1>Find your perfect<br/><em>portfolio design.</em></h1><p className="templates-subtitle">A starting point, not a limitation. Each design reshapes your story without changing a single word of it.</p></div>
      <div className="template-heading-note"><span>{portfolioTemplates.length} ORIGINAL LAYOUTS</span><p>Preview at desktop or mobile size.<br/>Apply when you’re ready.</p></div>
    </div>
    <div className="template-toolbar">
      <label className="template-search"><Search size={16}/><input aria-label="Search templates" placeholder="Search designs…" value={search} onChange={(event) => setSearch(event.target.value)}/>{search&&<button type="button" onClick={()=>setSearch("")} aria-label="Clear search"><X size={14}/></button>}</label>
      <div className="template-filters" role="group" aria-label="Filter templates by category">{categories.map((item)=><button type="button" key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div>
      <span className="template-results">{visibleTemplates.length} DESIGNS</span>
    </div>
    {error && <div className="template-message error" role="alert">{error}</div>}
    {notice && <div className="template-message success" role="status"><Check size={16}/>{notice}</div>}
    {!portfolio ? <div className="template-loading"><LoaderCircle size={20} className="spin"/>Loading your portfolio and design options…</div> :
      visibleTemplates.length ? <div className="template-gallery">{visibleTemplates.map((template,index) => {
        const selected = user && selectedTemplateId === template.id;
        return <article className={`template-option ${selected ? "is-selected" : ""}`} key={template.id}>
          <div className={`template-art ${template.shape}`}>
            <div className="art-browser"><span/><span/><span/><i>folio.</i><b>MENU</b></div>
            <div className="art-canvas">
              <div className="art-copy"><small>{template.category.toUpperCase()} · {String(index + 1).padStart(2,"0")}</small><strong>{template.id === "premium-dark" ? "DARK\nMATTERS." : template.id === "creative-designer" ? "Ideas in\nfull color." : template.id === "fullstack-developer" ? "BUILD\nWHAT’S NEXT." : template.id === "photography" ? "STORIES\nIN LIGHT." : template.id === "digital-marketing" ? "MAKE\nIT COUNT." : template.id === "executive" ? "Lead with\npurpose." : template.id === "student-fresher" ? "Curious.\nCapable." : template.name.split(" ").slice(0,2).join("\n")}</strong><i>{portfolio.name || "Aarav Mehta"} — {template.category}</i></div>
              <div className="art-shape">{template.shape==="premium-dark"||template.shape==="fullstack-developer"||template.shape==="freelancer-studio"?<><span/><span/><span/></>:template.shape==="photography"?<><i/><i/><i/><i/></>:<b>{(portfolio.name||"A").slice(0,1)}</b>}</div>
            </div>
            <div className="art-bottom"><span>SELECTED WORK</span><div><i/><i/><i/></div></div>
            <span className="template-number">{String(index+1).padStart(2,"0")}</span>
            {selected && <span className="template-selected"><Check size={13}/> CURRENT DESIGN</span>}
          </div>
          <div className="template-option-info">
            <div className="template-title-row"><div><p>{template.category.toUpperCase()} · {template.id.replaceAll("-"," ").toUpperCase()}</p><h2>{template.name}</h2></div><span className="template-swatch" style={{"--swatch":template.accent}} /></div>
            <p className="template-description">{template.description}</p>
            <div className="template-option-actions">
              <button type="button" className="template-preview-button" onClick={() => openPreview(template)}><Eye size={16}/>Preview</button>
              {user ? <button type="button" className={`button ${selected ? "template-applied" : "template-apply"}`} disabled={!!busy || selected} onClick={() => select(template)}>
                {busy === template.id ? <><LoaderCircle size={15} className="spin"/>Applying</> : selected ? <><Check size={15}/>Selected</> : "Use this design"}
              </button> : <a className="button template-apply" href="/auth">Sign in to use <ArrowUpRight size={14}/></a>}
            </div>
          </div>
        </article>;
      })}</div> : <div className="template-no-results"><Search size={22}/><h2>No designs match that search.</h2><p>Try a different phrase or choose another category.</p><button className="template-preview-button" onClick={()=>{setSearch("");setCategory("All");}}>Clear filters</button></div>
    }
    <div className="template-bottom-note"><span>DESIGNED TO TRAVEL</span><p>Every portfolio adapts to mobile, tablet, and desktop—your story stays clear on every screen.</p></div>
    {!user && <div className="gallery-cta"><div><p>YOUR STORY, YOUR STYLE</p><h2>Make the next move yours.</h2></div><a className="button button-primary" href="/auth">Create your portfolio <ArrowUpRight size={16}/></a></div>}
    {previewId && portfolio && <div className="template-preview-overlay" role="dialog" aria-modal="true" aria-label="Portfolio template preview">
      <div className="template-preview-toolbar"><div><span className="preview-live-dot"/><strong>Live preview</strong><span>Changes are not saved until you choose this design.</span></div><div className="preview-device-switch"><button type="button" className={previewMode==="desktop"?"active":""} onClick={()=>setPreviewMode("desktop")}>Desktop</button><button type="button" className={previewMode==="mobile"?"active":""} onClick={()=>setPreviewMode("mobile")}><Smartphone size={14}/>Mobile</button></div><button type="button" aria-label="Close preview" onClick={() => setPreviewId("")}><X size={19}/></button></div>
      <div className={`template-preview-frame ${previewMode==="mobile"?"mobile-preview":""}`}><PortfolioView portfolio={{...portfolio,template:previewId,theme:{accent:portfolioTemplates.find((item)=>item.id===previewId).accent,background:portfolioTemplates.find((item)=>item.id===previewId).background}}} projects={projects} username={portfolio.username || "demo"} preview /></div>
      <div className="template-preview-footer"><div><span>Viewing: <strong>{portfolioTemplates.find((item)=>item.id===previewId).name}</strong></span>{error&&<span className="preview-apply-error" role="alert">{error}</span>}</div>{user ? <button className="button button-dark" type="button" disabled={!!busy} onClick={() => { const selected = portfolioTemplates.find((item)=>item.id===previewId); select(selected).then((success)=>{if(success)setPreviewId("");}); }}>{busy===previewId?"Applying…":"Use this design"}</button> : <a className="button button-dark" href="/auth">Sign in to use this design</a>}</div>
    </div>}
  </>;

  if (user) return <AppShell user={user} logout={logout}>{content}</AppShell>;
  return <main className="public-templates-page"><header className="demo-gallery-nav"><Logo/><nav><a href="/demo-portfolios">Explore examples</a><a href="/auth">Sign in <ArrowUpRight size={14}/></a></nav></header><div className="public-templates-content">{content}</div></main>;
}
