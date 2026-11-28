import { ArrowRight, Check, LayoutTemplate, MousePointer2, Share2, Sparkles } from "lucide-react";
import Logo from "../components/Logo";

export default function Landing({ user }) {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Logo />
        <nav><a href="/templates">Templates</a><a href="/demo-portfolios">Explore portfolios</a><a href="#how">How it works</a></nav>
        <a className="button button-dark" href={user ? "/dashboard" : "/auth"}>{user ? "Dashboard" : "Get started"}<ArrowRight size={16} /></a>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> Built for independent talent</div>
            <h1>Your work deserves<br/><em>a remarkable</em> portfolio.</h1>
            <p>Turn experience, projects, and personality into a polished portfolio—without wrestling with code or design tools.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={user ? "/dashboard" : "/auth"}>Build your portfolio <ArrowRight size={17} /></a>
              <a className="text-link" href="#how">See how it works</a>
              <a className="text-link landing-demo-link" href="/demo-portfolios">Explore demo portfolios</a>
            </div>
            <div className="proof"><div className="proof-avatars"><span>A</span><span>M</span><span>K</span></div><span><strong>Made for modern creators</strong><br/>Simple. Fast. Yours.</span></div>
          </div>
          <div className="hero-visual" aria-label="Portfolio preview">
            <div className="preview-window">
              <div className="preview-bar"><span /><span /><span /></div>
              <div className="preview-body">
                <div className="preview-head">
                  <div><small>Product designer</small><h2>Alex Morgan</h2></div>
                  <div className="preview-avatar">AM</div>
                </div>
                <p>I design useful digital products for people and teams.</p>
                <div className="preview-tags"><span>Product design</span><span>Research</span><span>Strategy</span></div>
                <div className="preview-grid">
                  <div className="preview-card coral"><div className="card-ui"><span /><span /><span /></div><b>Fintech, redesigned</b></div>
                  <div className="preview-card mint"><div className="card-ui circle" /><b>Health companion</b></div>
                </div>
              </div>
            </div>
            <div className="floating-badge badge-publish"><Check size={14}/> Published</div>
            <div className="floating-badge badge-share"><Share2 size={14}/> Shareable link</div>
          </div>
        </section>
        <section className="feature-strip" id="features">
          <article><div className="feature-icon"><LayoutTemplate size={21}/></div><div><h3>Professional by default</h3><p>Thoughtful layouts make every portfolio feel considered.</p></div></article>
          <article><div className="feature-icon"><MousePointer2 size={21}/></div><div><h3>Edit without friction</h3><p>Update your story and projects in a focused workspace.</p></div></article>
          <article><div className="feature-icon"><Share2 size={21}/></div><div><h3>Share everywhere</h3><p>Publish once and give clients a clean public link.</p></div></article>
        </section>
        <section className="how" id="how">
          <div><span>01</span><h2>Make it yours</h2><p>Add your introduction, experience, skills, and social links.</p></div>
          <div><span>02</span><h2>Show the work</h2><p>Build a project gallery with clear details and outcomes.</p></div>
          <div><span>03</span><h2>Publish and share</h2><p>Choose your public name and share your portfolio instantly.</p></div>
        </section>
      </main>
      <footer><Logo/><p>Build your professional presence.</p><span>© 2026 FreelanceFolio</span></footer>
    </div>
  );
}
