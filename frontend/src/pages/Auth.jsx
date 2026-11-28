import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import api from "../api";
import Logo from "../components/Logo";

export default function Auth({ setUser }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError(""); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("freelancefolio_token", data.token);
      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not complete that request");
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-aside">
        <Logo light />
        <div className="auth-quote"><span>“</span><blockquote>A clear portfolio doesn’t just show what you’ve done. It shows what you’re ready to do next.</blockquote></div>
        <div className="auth-dots"><i/><i/><i/></div>
      </div>
      <main className="auth-main">
        <Link className="back-link" to="/"><ArrowLeft size={16}/> Back to home</Link>
        <form className="auth-card" onSubmit={submit}>
          <div className="auth-mobile-logo"><Logo /></div>
          <div className="auth-heading">
            <p>{mode === "login" ? "Welcome back" : "Create your account"}</p>
            <h1>{mode === "login" ? "Sign in to your folio." : "Start building your folio."}</h1>
          </div>
          {mode === "register" && <label>Full name<input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Jordan Lee" required /></label>}
          <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} placeholder={mode === "register" ? "At least 8 characters" : "Your password"} minLength={mode === "register" ? 8 : 1} required /></label>
          {error && <div className="form-error">{error}</div>}
          <button className="button button-primary auth-submit" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}<ArrowRight size={17}/></button>
          {mode === "register" && <p className="terms"><Check size={13}/> By continuing, you agree to keep it professional.</p>}
          <p className="auth-switch">{mode === "login" ? "New here?" : "Already have an account?"} <button type="button" onClick={() => {setMode(mode === "login" ? "register" : "login"); setError("");}}>{mode === "login" ? "Create an account" : "Sign in"}</button></p>
        </form>
      </main>
    </div>
  );
}
