import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import api from "./api";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Projects from "./pages/Projects";
import PublicPortfolio from "./pages/PublicPortfolio";
import Templates from "./pages/Templates";
import Settings from "./pages/Settings";
import DemoPortfolios from "./pages/DemoPortfolios";
import DemoPortfolio from "./pages/DemoPortfolio";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("freelancefolio_token");
    if (!token) return setLoading(false);
    api.get("/auth/me")
      .then(({ data }) => setUser(data))
      .catch(() => localStorage.removeItem("freelancefolio_token"))
      .finally(() => setLoading(false));
  }, []);

  const logout = () => {
    localStorage.removeItem("freelancefolio_token");
    setUser(null);
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <Routes>
      <Route path="/" element={<Landing user={user} logout={logout} />} />
      <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth setUser={setUser} />} />
      <Route path="/dashboard" element={user ? <Dashboard user={user} logout={logout} /> : <Navigate to="/auth" />} />
      <Route path="/profile" element={user ? <Profile user={user} logout={logout} /> : <Navigate to="/auth" />} />
      <Route path="/projects" element={user ? <Projects user={user} logout={logout} /> : <Navigate to="/auth" />} />
      <Route path="/templates" element={<Templates user={user} logout={logout} />} />
      <Route path="/demo-portfolios" element={<DemoPortfolios />} />
      <Route path="/demo/:username" element={<DemoPortfolio />} />
      <Route path="/settings" element={user ? <Settings user={user} logout={logout} /> : <Navigate to="/auth" />} />
      <Route path="/u/:username" element={<PublicPortfolio />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
