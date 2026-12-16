import { useLayoutEffect, useState } from "react";
import { ChevronDown, CreditCard, House, Plus, UserRound } from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import OrganiserDashboard from "./OrganiserDashboard";
import OrganiserCreateActivity from "./OrganiserCreateActivity";
import { confirmationDate, readOrganiserActivities, storeOrganiserActivities } from "./organiserActivities";
import "../admin/admin.css";
import "./organiser.css";

function EditActivity({ activities, onSave }) {
  const { activityId } = useParams();
  const activity = activities.find(({ id }) => id === activityId);
  return activity
    ? <OrganiserCreateActivity key={activity.id} activity={activity} onSave={onSave} />
    : <MissingActivity />;
}

function MissingActivity() {
  return <><h1>Activity not found</h1><Link className="admin-button" to="/organiser">Back to dashboard</Link></>;
}

export default function OrganiserArea() {
  const [activities, setActivities] = useState(readOrganiserActivities);
  const [notice, setNotice] = useState("");
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const editing = pathname.startsWith("/organiser/edit/");

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  function updateActivities(next, message) {
    setActivities(next);
    setNotice(storeOrganiserActivities(next)
      ? message
      : message + " Browser storage is unavailable. This change lasts until you reload.");
  }

  function saveActivity(fields, existing) {
    const next = existing
      ? activities.map((item) => item.id === existing.id ? { ...item, ...fields } : item)
      : [...activities, { ...fields, id: crypto.randomUUID(), confirmed: confirmationDate() }];
    updateActivities(next, existing ? "Activity updated." : "Activity saved.");
    navigate("/organiser", { replace: true });
  }

  function confirmActivity(activity) {
    updateActivities(
      activities.map((item) => item.id === activity.id ? { ...item, confirmed: confirmationDate() } : item),
      activity.title + " was confirmed.",
    );
  }

  function deleteActivity(activity) {
    updateActivities(activities.filter(({ id }) => id !== activity.id), activity.title + " was deleted.");
  }

  return (
    <div className="admin-shell organiser-shell">
      <Navbar
        searchValue={query}
        onSearch={(value) => navigate(value ? "/organiser?" + new URLSearchParams({ q: value }) : "/organiser")}
        endAction={<details className="admin-menu">
          <summary><UserRound size={17} aria-hidden="true" /> Organiser <ChevronDown size={16} aria-hidden="true" /></summary>
          <Link to="/">Back to website</Link>
        </details>}
      />
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-area-label">
            <CreditCard size={30} aria-hidden="true" />
            <div><strong>Organiser Area</strong><p>Linz Community Centre</p></div>
          </div>
          <nav aria-label="Organiser area">
            <NavLink to="/organiser" end className={({ isActive }) => isActive || editing ? "admin-nav-selected" : undefined}>
              <House aria-hidden="true" /> Dashboard
            </NavLink>
            <NavLink to="/organiser/create" className={({ isActive }) => isActive ? "admin-nav-selected" : undefined}>
              <Plus aria-hidden="true" /> Create Activity
            </NavLink>
          </nav>
        </aside>
        <main className="admin-content">
          <Routes>
            <Route index element={<OrganiserDashboard activities={activities} query={query} notice={notice} onConfirm={confirmActivity} onDelete={deleteActivity} />} />
            <Route path="create" element={<OrganiserCreateActivity onSave={saveActivity} />} />
            <Route path="edit/:activityId" element={<EditActivity activities={activities} onSave={saveActivity} />} />
            <Route path="*" element={<MissingActivity />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
