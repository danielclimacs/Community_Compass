import { useState } from "react";
import { CircleCheckBig, ChevronDown, CreditCard, List, UserRound } from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import AdminPendingDashboard from "./AdminPendingDashboard";
import AdminReviewActivity from "./AdminReviewActivity";
import { demoActivities, readReviewDecisions, storeReviewDecisions } from "./adminActivities";
import "./admin.css";

function AdminArea() {
  const [decisions, setDecisions] = useState(readReviewDecisions);
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const query = params.get("q") || "";
  const isApproved = location.pathname.split("/")[2] === "approved" || params.get("from") === "approved";
  const listPath = isApproved ? "/admin/approved" : "/admin";
  const returnTo = query ? listPath + "?" + new URLSearchParams({ q: query }) : listPath;
  const activities = demoActivities.map((activity) => ({
    ...activity, status: decisions[activity.id] ?? "pending",
  }));

  function handleSearch(value) {
    navigate(value ? listPath + "?" + new URLSearchParams({ q: value }) : listPath);
  }

  function handleDecision(activity, status) {
    const latest = { ...decisions, ...readReviewDecisions() };
    if (latest[activity.id]) {
      setDecisions(latest);
      navigate(returnTo, { replace: true, state: { notice: activity.title + " was already reviewed." } });
      return;
    }

    const next = { ...latest, [activity.id]: status };
    setDecisions(next);
    storeReviewDecisions(next);
    navigate(returnTo, { replace: true, state: { notice: activity.title + " was " + status + "." } });
  }

  return (
    <div className="admin-shell">
      <Navbar searchValue={query} onSearch={handleSearch} endAction={<AdminMenu />} />
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-area-label">
            <CreditCard size={30} aria-hidden="true" />
            <div><strong>Admin Area</strong><p>Community Compass</p></div>
          </div>
          <nav aria-label="Admin area">
            <NavLink to="/admin" end className={isApproved ? undefined : "admin-nav-selected"}>
              <List aria-hidden="true" /> Pending Actions
            </NavLink>
            <NavLink to="/admin/approved" className={isApproved ? "admin-nav-selected" : undefined}>
              <CircleCheckBig aria-hidden="true" /> Approved Activities
            </NavLink>
          </nav>
        </aside>
        <main className="admin-content">
          <Routes>
            <Route index element={<AdminPendingDashboard key="pending" activities={activities} query={query} notice={location.state?.notice} />} />
            <Route path="approved" element={<AdminPendingDashboard key="approved" activities={activities} query={query} approved />} />
            <Route path="review/:activityId" element={<AdminReviewActivity activities={activities} returnTo={returnTo} onDecision={handleDecision} />} />
            <Route path="*" element={<><h1>Page not found</h1><Link className="admin-button" to="/admin">Back to pending activities</Link></>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function AdminMenu() {
  return (
    <details className="admin-menu">
      <summary><UserRound size={17} aria-hidden="true" /> Admin <ChevronDown size={16} aria-hidden="true" /></summary>
      <Link to="/">Back to website</Link>
    </details>
  );
}

export default AdminArea;
