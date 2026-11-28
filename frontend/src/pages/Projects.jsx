import { useEffect, useState } from "react";
import { ExternalLink, FolderPlus, Pencil, Plus, Trash2, X } from "lucide-react";
import api from "../api";
import AppShell from "../components/AppShell";

const blank = { title:"", description:"", technologies:"", projectImage:"", projectLink:"", githubLink:"" };

export default function Projects({ user, logout }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => api.get("/projects").then(({data}) => { setProjects(data); setError(""); });
  useEffect(() => { load().catch((err) => setError(err.response?.data?.message || "Could not load projects. Refresh to try again.")); }, []);

  const openNew = () => { setEditing(null); setForm(blank); setOpen(true); };
  const openEdit = (project) => { setEditing(project._id); setForm({...project, technologies:project.technologies?.join(", ") || ""}); setOpen(true); };
  const save = async (event) => {
    event.preventDefault();
    const payload = {...form, technologies:form.technologies.split(",").map(v=>v.trim()).filter(Boolean)};
    setSaving(true); setError("");
    try {
      if (editing) await api.put(`/projects/${editing}`, payload); else await api.post("/projects", payload);
      setOpen(false); await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the project. Please try again.");
    } finally { setSaving(false); }
  };
  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const body = new FormData();
    body.append("image", file);
    try {
      const { data } = await api.post("/uploads", body, { headers:{ "Content-Type":"multipart/form-data" } });
      setForm((current) => ({ ...current, projectImage:data.url }));
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Image upload failed. Try a JPG, PNG, or WebP under 5 MB.");
    } finally { setUploading(false); }
  };
  const remove = async (project) => {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    setError("");
    try { await api.delete(`/projects/${project._id}`); await load(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete the project."); }
  };

  return <AppShell user={user} logout={logout}>
    <div className="page-head"><div><p className="overline">Your work</p><h1>Projects</h1></div><button className="button button-dark" onClick={openNew}><Plus size={17}/>Add project</button></div>
    {error&&<div className="page-alert error" role="alert">{error}</div>}
    {projects.length ? <div className="projects-grid">{projects.map(project=><article className="project-card" key={project._id}><div className={`project-cover ${project.projectImage ? "image" : ""}`} style={project.projectImage?{backgroundImage:`url(${project.projectImage})`}:undefined}><span>{project.title[0]?.toUpperCase()}</span></div><div className="project-card-body"><div className="project-card-title"><h2>{project.title}</h2><div><button className="icon-button" onClick={()=>openEdit(project)} title="Edit"><Pencil size={16}/></button><button className="icon-button muted" onClick={()=>remove(project)} title="Delete"><Trash2 size={16}/></button></div></div><p>{project.description}</p><div className="tech-tags">{project.technologies?.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-links">{project.projectLink&&<a href={project.projectLink} target="_blank" rel="noreferrer"><ExternalLink size={14}/>Live</a>} {project.githubLink&&<a href={project.githubLink} target="_blank" rel="noreferrer">GitHub</a>}</div></div></article>)}</div> : <div className="large-empty"><div><FolderPlus size={28}/></div><h2>Your project shelf is empty</h2><p>Show the work you are proud of, with context and outcomes.</p><button className="button button-primary" onClick={openNew}><Plus size={17}/>Add your first project</button></div>}
    {open&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><form className="project-modal" onSubmit={save}><div className="modal-head"><div><p>Project details</p><h2>{editing?"Edit project":"New project"}</h2></div><button type="button" className="icon-button" onClick={()=>setOpen(false)}><X size={18}/></button></div><div className="form-grid"><label className="full">Project title<input required maxLength="120" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Northstar dashboard" /></label><label className="full">Description<textarea required rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What did you make, and why did it matter?" /></label><label className="full">Technologies<input value={form.technologies} onChange={e=>setForm({...form,technologies:e.target.value})} placeholder="React, Node.js, MongoDB" /><small>Separate with commas</small></label><label className="full">Image URL<input value={form.projectImage} onChange={e=>setForm({...form,projectImage:e.target.value})} placeholder="https://..." /></label><label className="full">Upload project image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadImage} /><small>{uploading?"Uploading...":"JPG, PNG or WebP, up to 5 MB"}</small></label><label>Live URL<input value={form.projectLink} onChange={e=>setForm({...form,projectLink:e.target.value})} placeholder="https://..." /></label><label>GitHub URL<input value={form.githubLink} onChange={e=>setForm({...form,githubLink:e.target.value})} placeholder="https://github.com/..." /></label></div><div className="modal-actions"><button type="button" className="button button-ghost" onClick={()=>setOpen(false)}>Cancel</button><button className="button button-dark" type="submit">{editing?"Save changes":"Add project"}</button></div></form></div>}
  </AppShell>;
}
