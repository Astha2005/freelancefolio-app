import { NavLink } from "react-router-dom";
import { LayoutDashboard, UserRound, BriefcaseBusiness, LogOut, Palette, Settings } from "lucide-react";
import Logo from "./Logo";

export default function AppShell({ user, logout, children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo light />
        <nav className="side-nav" aria-label="Main navigation">
          <NavLink to="/dashboard"><LayoutDashboard size={18} />Dashboard</NavLink>
          <NavLink to="/profile"><UserRound size={18} />Profile</NavLink>
          <NavLink to="/projects"><BriefcaseBusiness size={18} />Projects</NavLink>
          <NavLink to="/templates"><Palette size={18} />Templates</NavLink>
          <NavLink to="/settings"><Settings size={18} />Settings</NavLink>
        </nav>
        <div className="side-footer">
          <div className="avatar">{user.name?.[0]?.toUpperCase() || "U"}</div>
          <div className="side-user"><strong>{user.name}</strong><span>{user.email}</span></div>
          <button className="icon-button" onClick={logout} title="Sign out" aria-label="Sign out"><LogOut size={18} /></button>
        </div>
      </aside>
      <main className="app-main">
        <button className="mobile-logout" onClick={logout}>Sign out</button>
        {children}
      </main>
    </div>
  );
}
