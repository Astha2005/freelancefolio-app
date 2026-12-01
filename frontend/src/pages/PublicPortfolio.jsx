import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import PortfolioView from "../components/PortfolioView";

export default function PublicPortfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setData(null);
    setError("");
    api.get(`/portfolio/${username}`)
      .then(({ data: result }) => {
        if (!active) return;
        const name = result.portfolio?.name || result.user?.name || "";
        setData({ ...result, portfolio: { ...result.portfolio, name } });
      })
      .catch((err) => { if (active) setError(err.response?.data?.message || "Could not load this portfolio"); });
    return () => { active = false; };
  }, [username]);

  useEffect(() => {
    if (data?.portfolio?.name) document.title = `${data.portfolio.name} — FreelanceFolio`;
    return () => { document.title = "FreelanceFolio"; };
  }, [data]);

  if (error) return <div className="public-empty"><span className="public-empty-mark">F.</span><p>PORTFOLIO NOT FOUND</p><h1>This page isn’t available.</h1><a href="/">Explore FreelanceFolio</a></div>;
  if (!data) return <div className="loading-screen"><div className="spinner" /><span>Curating the portfolio…</span></div>;

  return <PortfolioView portfolio={data.portfolio} projects={data.projects} username={username} />;
}
