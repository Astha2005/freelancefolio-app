import { useEffect, useState } from "react";
import { Check, Plus, Save, Trash2 } from "lucide-react";
import api from "../api";
import AppShell from "../components/AppShell";

const empty = { name:"", username:"", headline:"", bio:"", profileImage:"", skills:"", education:[{degree:"", institution:"", year:""}], experience:[{role:"", company:"", period:"", description:""}], location:"", contactInformation:{email:"",phone:""}, socialLinks:{website:"",linkedin:"",github:"",twitter:""} };

function defaultUsername(name, userId) {
  const base = (name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "portfolio";
  return `${base}-${userId?.slice(-6) || "user"}`;
}

export default function Profile({ user, logout }) {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  useEffect(() => {
    api.get("/profile")
      .then(({data}) => setForm({...empty, ...data, username:data.username || defaultUsername(data.name || user.name, user.id), skills:data.skills?.join(", ") || "", education:data.education?.length ? data.education : empty.education, experience:data.experience?.length ? data.experience : empty.experience, contactInformation:{...empty.contactInformation,...data.contactInformation}, socialLinks:{...empty.socialLinks,...data.socialLinks}}))
      .catch((err) => setLoadError(err.response?.data?.message || "Could not load your profile. Refresh to try again."));
  }, [user.id, user.name]);

  const updateArray = (key, index, field, value) => setForm({...form,[key]:form[key].map((item,i) => i === index ? {...item,[field]:value} : item)});
  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true); setUploadError("");
    const body = new FormData();
    body.append("image", file);
    try {
      const { data } = await api.post("/uploads", body, { headers:{ "Content-Type":"multipart/form-data" } });
      setForm((current) => ({ ...current, profileImage:data.url }));
    } catch (err) {
      setUploadError(err.response?.data?.message || "Image upload failed");
    } finally { setUploading(false); }
  };
  const save = async (event) => {
    event.preventDefault(); setBusy(true); setSaved(false); setSaveError("");
    try {
      const { data } = await api.put("/profile", {...form, username:form.username || defaultUsername(form.name || user.name, user.id), name:form.name, skills:form.skills.split(",").map(s=>s.trim()).filter(Boolean)});
      setForm((current) => ({ ...current, username: data.username || current.username }));
      setSaved(true); setTimeout(()=>setSaved(false),2500);
    } catch (err) {
      setSaveError(err.response?.data?.message || "Could not save your profile. Please try again.");
    } finally { setBusy(false); }
  };

  return <AppShell user={user} logout={logout}>
    <div className="page-head"><div><p className="overline">Portfolio content</p><h1>Profile</h1></div><button form="profile-form" className="button button-dark" disabled={busy}>{saved?<><Check size={17}/>Saved</>:<><Save size={17}/>{busy?"Saving...":"Save changes"}</>}</button></div>
    {loadError&&<div className="page-alert error" role="alert">{loadError}</div>}
    {saveError&&<div className="page-alert error" role="alert">{saveError}</div>}
    <form id="profile-form" className="editor-layout" onSubmit={save}>
      <aside className="editor-tabs"><b>Profile sections</b><a className="active" href="#essentials">Essentials</a><a href="#education">Education</a><a href="#experience">Experience</a><a href="#contact">Links</a></aside>
      <div className="editor-content">
        <section className="editor-section" id="essentials"><div className="section-title"><span>01</span><div><h2>Essentials</h2><p>The short introduction visitors will see first.</p></div></div>
          <div className="form-grid">
            <label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></label>
            <label>Public username<input value={form.username} onChange={e=>setForm({...form,username:e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,"")})} /></label>
            <label className="full">Professional headline<input value={form.headline} onChange={e=>setForm({...form,headline:e.target.value})} placeholder="Independent product designer" /></label>
            <label className="full">About<textarea rows="5" value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} placeholder="Share your approach and what you do..." /></label>
            <label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Mumbai, India" /></label>
            <label>Upload profile image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadImage} /><small>{uploading ? "Uploading..." : "JPG, PNG or WebP, up to 5 MB"}</small>{uploadError&&<div className="form-error">{uploadError}</div>}</label>
            <label className="full">Skills<input value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})} placeholder="UI/UX, Figma, React" /><small>Separate skills with commas</small></label>
          </div>
        </section>
        <section className="editor-section" id="education"><div className="section-title"><span>02</span><div><h2>Education</h2></div></div>{form.education.map((item,i)=><div className="repeat-grid" key={i}><input placeholder="Degree" value={item.degree} onChange={e=>updateArray("education",i,"degree",e.target.value)} /><input placeholder="Institution" value={item.institution} onChange={e=>updateArray("education",i,"institution",e.target.value)} /><input placeholder="Year" value={item.year} onChange={e=>updateArray("education",i,"year",e.target.value)} /><button type="button" className="icon-button muted" onClick={()=>setForm({...form,education:form.education.filter((_,x)=>x!==i)})}><Trash2 size={16}/></button></div>)}<button type="button" className="add-link" onClick={()=>setForm({...form,education:[...form.education,{degree:"",institution:"",year:""}]})}><Plus size={15}/>Add education</button></section>
        <section className="editor-section" id="experience"><div className="section-title"><span>03</span><div><h2>Experience</h2></div></div>{form.experience.map((item,i)=><div className="repeat-grid experience-grid" key={i}><input placeholder="Role" value={item.role} onChange={e=>updateArray("experience",i,"role",e.target.value)} /><input placeholder="Company" value={item.company} onChange={e=>updateArray("experience",i,"company",e.target.value)} /><input placeholder="Period" value={item.period} onChange={e=>updateArray("experience",i,"period",e.target.value)} /><textarea placeholder="Description" value={item.description} onChange={e=>updateArray("experience",i,"description",e.target.value)} /><button type="button" className="icon-button muted" onClick={()=>setForm({...form,experience:form.experience.filter((_,x)=>x!==i)})}><Trash2 size={16}/></button></div>)}<button type="button" className="add-link" onClick={()=>setForm({...form,experience:[...form.experience,{role:"",company:"",period:"",description:""}]})}><Plus size={15}/>Add experience</button></section>
        <section className="editor-section" id="contact"><div className="section-title"><span>04</span><div><h2>Contact & social</h2></div></div><div className="form-grid"><label>Email<input value={form.contactInformation.email} onChange={e=>setForm({...form,contactInformation:{...form.contactInformation,email:e.target.value}})} /></label><label>Phone<input value={form.contactInformation.phone} onChange={e=>setForm({...form,contactInformation:{...form.contactInformation,phone:e.target.value}})} /></label><label>Website<input value={form.socialLinks.website} onChange={e=>setForm({...form,socialLinks:{...form.socialLinks,website:e.target.value}})} /></label><label>LinkedIn<input value={form.socialLinks.linkedin} onChange={e=>setForm({...form,socialLinks:{...form.socialLinks,linkedin:e.target.value}})} /></label><label>GitHub<input value={form.socialLinks.github} onChange={e=>setForm({...form,socialLinks:{...form.socialLinks,github:e.target.value}})} /></label><label>Twitter / X<input value={form.socialLinks.twitter} onChange={e=>setForm({...form,socialLinks:{...form.socialLinks,twitter:e.target.value}})} /></label></div></section>
      </div>
    </form>
  </AppShell>;
}
