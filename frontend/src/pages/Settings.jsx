import { useState } from "react";
import { Check, Trash2 } from "lucide-react";
import api from "../api";
import AppShell from "../components/AppShell";

export default function Settings({ user, logout }) {
  const [passwords, setPasswords] = useState({ currentPassword:"", newPassword:"" });
  const [deletePassword, setDeletePassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const changePassword = async (event) => {
    event.preventDefault(); setMessage(""); setError("");
    try { await api.put("/account/password", passwords); setMessage("Password updated successfully."); setPasswords({currentPassword:"",newPassword:""}); }
    catch (err) { setError(err.response?.data?.message || "Could not update password"); }
  };

  const deleteAccount = async () => {
    if (!window.confirm("Delete this account and all its portfolio data? This cannot be undone.")) return;
    try { await api.delete("/account", { data:{password:deletePassword} }); logout(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete account"); }
  };

  return <AppShell user={user} logout={logout}>
    <div className="page-head"><div><p className="overline">Account</p><h1>Settings</h1></div></div>
    <div className="settings-layout">
      <section className="settings-card"><h2>Account details</h2><div className="account-row"><span>Full name</span><strong>{user.name}</strong></div><div className="account-row"><span>Email address</span><strong>{user.email}</strong></div></section>
      <form className="settings-card" onSubmit={changePassword}><h2>Change password</h2><label>Current password<input type="password" value={passwords.currentPassword} onChange={e=>setPasswords({...passwords,currentPassword:e.target.value})} required /></label><label>New password<input type="password" minLength="8" value={passwords.newPassword} onChange={e=>setPasswords({...passwords,newPassword:e.target.value})} required /></label>{message&&<div className="form-success"><Check size={14}/>{message}</div>}{error&&<div className="form-error">{error}</div>}<button className="button button-dark" type="submit">Update password</button></form>
      <section className="settings-card danger"><h2>Delete account</h2><p>Permanently remove your account, profile, projects, and public portfolio.</p><label>Password<input type="password" value={deletePassword} onChange={e=>setDeletePassword(e.target.value)} placeholder="Confirm with your password" /></label><button className="button delete-button" onClick={deleteAccount}><Trash2 size={16}/>Delete account</button></section>
    </div>
  </AppShell>;
}
