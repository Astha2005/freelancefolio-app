import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, ExternalLink, FolderPlus, Globe2, Pencil } from "lucide-react";
import api from "../api";
import AppShell from "../components/AppShell";

export default function Dashboard({ user, logout }) {
  const [portfolio, setPortfolio] = useState(null);
  const [projects, setProjects] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    api.get("/portfolio/me")
      .then(({data}) => { setPortfolio(data.portfolio); setProjects(data.projects); })
      .catch((err) => setError(err.response?.data?.message || "Could not load your workspace. Refresh to try again."));
  }, []);

  const togglePublished = async () => {
    if (!portfolio) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { data } = await api.put("/portfolio/me", { published: !portfolio.published });
      setPortfolio(data);
      setNotice(data.published ? "Your portfolio is live." : "Your portfolio is now private.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update publishing status.");
    } finally { setBusy(false); }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/u/${portfolio.username}`);
      setNotice("Public portfolio link copied.");
      setError("");
    } catch {
      setError("Clipboard access is unavailable. Copy the public URL from your browser address bar.");
    }
  };

  const fields = [portfolio?.headline, portfolio?.bio, portfolio?.skills?.length, portfolio?.education?.length, portfolio?.experience?.length];
  const completion = portfolio ? Math.round(fields.filter(Boolean).length / fields.length * 100) : 0;

  return (
    <AppShell user={user} logout={logout}>
      <div className="page-head">
        <div><p className="overline">Your workspace</p><h1>Good morning, {user.name?.split(" ")[0]}.</h1></div>
        <Link className="button button-dark" to="/projects"><FolderPlus size={17}/>Add project</Link>
      </div>
      {error && <div className="page-alert error" role="alert">{error}</div>}
      {notice && <div className="page-alert success" role="status">{notice}</div>}
      <div className="dashboard-grid">
        <section className="dashboard-card overview-card">
          <div className="card-heading"><div><p>Portfolio status</p><h2>{portfolio?.published ? "Live and visible" : "Ready when you are"}</h2></div><span className={`status-pill ${portfolio?.published ? "live" : ""}`}><i/>{portfolio?.published ? "Published" : "Draft"}</span></div>
          <div className="completion"><div className="completion-top"><span>Profile completion</span><strong>{completion}%</strong></div><div className="progress"><span style={{width: `${completion}%`}} /></div></div>
          <div className="completion-actions"><Link to="/profile"><Pencil size={16}/>Complete profile</Link><button onClick={togglePublished} disabled={busy}>{portfolio?.published ? "Unpublish" : "Publish portfolio"}<ArrowRight size={16}/></button></div>
        </section>
        <section className="dashboard-card metric-card"><div className="metric-icon"><BriefcaseBusiness size={21}/></div><p>Projects</p><strong>{projects.length}</strong><Link to="/projects">Manage projects <ArrowRight size={14}/></Link></section>
        <section className="dashboard-card link-card">
          <div className="metric-icon green"><Globe2 size={21}/></div><p>Public link</p>
          {portfolio?.published ? <><a href={`/u/${portfolio.username}`} target="_blank" rel="noreferrer">/{portfolio.username}<ExternalLink size={14}/></a><button onClick={copyLink}>Copy link</button></> : <span>Publish to activate your public link</span>}
        </section>
        <section className="dashboard-card recent-card">
          <div className="card-heading"><div><p>Recent work</p><h2>Latest projects</h2></div><Link to="/projects">View all</Link></div>
          {projects.length ? <div className="project-list">{projects.slice(0,3).map((project) => <article key={project._id}><div className="project-thumb">{project.title[0]}</div><div><strong>{project.title}</strong><p>{project.technologies?.slice(0,3).join(" · ") || "Project"}</p></div><Link to="/projects" aria-label={`Edit ${project.title}`}><Pencil size={16}/></Link></article>)}</div> : <div className="empty-state"><div><FolderPlus size={24}/></div><h3>No projects yet</h3><p>Add your first project to start telling your story.</p><Link className="text-link" to="/projects">Add a project <ArrowRight size={14}/></Link></div>}
        </section>
      </div>
    </AppShell>
  );
}
