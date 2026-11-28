import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PortfolioView from "../components/PortfolioView";
import { findDemoPortfolio } from "../data/demoPortfolios";

export default function DemoPortfolio() {
  const { username } = useParams();
  const portfolio = findDemoPortfolio(username);
  if (!portfolio) return <div className="public-empty"><span className="public-empty-mark">F.</span><p>DEMO NOT FOUND</p><h1>We couldn’t find that example.</h1><Link to="/demo-portfolios">Browse demo portfolios</Link></div>;
  return <>
    <div className="demo-return"><Link to="/demo-portfolios"><ArrowLeft size={14}/>All demo portfolios</Link><span>DEMO PROFILE · FICTIONAL CONTENT</span></div>
    <PortfolioView portfolio={portfolio} projects={portfolio.projects} username={portfolio.username} demo />
  </>;
}
