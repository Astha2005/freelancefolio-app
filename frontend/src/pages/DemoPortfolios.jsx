import { ArrowUpRight, Sparkles } from "lucide-react";
import Logo from "../components/Logo";
import { demoPortfolios } from "../data/demoPortfolios";

export default function DemoPortfolios() {
  return <main className="demo-gallery-page">
    <header className="demo-gallery-nav"><Logo/><nav><a href="/templates">Browse templates</a><a href="/auth">Build your own <ArrowUpRight size={14}/></a></nav></header>
    <section className="demo-gallery-hero"><p><Sparkles size={14}/> FREELANCEFOLIO PRESENTS</p><h1>Four careers.<br/><em>Four ways to stand out.</em></h1><span>Explore fictional, fully-populated portfolio examples built with the same templates and rendering system available to every FreelanceFolio member.</span><div className="demo-gallery-count"><strong>04</strong><small>DEMO PROFILES<br/>MADE TO EXPLORE</small></div></section>
    <section className="demo-profile-grid" aria-label="Demonstration portfolios">{demoPortfolios.map((profile,index)=><article className={`demo-profile-card demo-card-${index+1}`} key={profile.username}>
      <a className="demo-profile-image" href={`/demo/${profile.username}`} style={{backgroundImage:`url(${profile.profileImage})`}} aria-label={`View ${profile.name}'s portfolio`}><span>DEMO / 0{index+1}</span><b>↗</b></a>
      <div className="demo-profile-info"><div><p>{profile.profession}</p><h2>{profile.name}</h2><span>{profile.location}</span></div><p className="demo-profile-bio">{profile.bio}</p><div className="demo-profile-footer"><span>STYLE <strong>{profile.template.replaceAll("-"," ")}</strong></span><a href={`/demo/${profile.username}`}>View portfolio <ArrowUpRight size={15}/></a></div></div>
    </article>)}</section>
    <footer className="demo-gallery-footer"><strong>See yourself in the work.</strong><p>Choose a template, make it yours, and share your story.</p><a className="button button-primary" href="/auth">Create your portfolio <ArrowUpRight size={16}/></a></footer>
  </main>;
}
