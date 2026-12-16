import { useEffect, useLayoutEffect, useState } from "react";
import { ChevronDown, CreditCard, House, Plus, UserRound } from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import OrganiserDashboard from "./OrganiserDashboard";
import OrganiserCreateActivity from "./OrganiserCreateActivity";
import { confirmationDate } from "./organiserActivities";
import { createActivity, deleteActivity as removeActivity, fetchActivities, updateActivity } from "../../services/api";
import "../admin/admin.css";
import "./organiser.css";

function EditActivity({ activities, onSave }) {
  const { activityId } = useParams();
  const activity = activities.find(({ id }) => String(id) === activityId);
  return activity
    ? <OrganiserCreateActivity key={activity.id} activity={activity} onSave={onSave} />
    : <MissingActivity />;
}

function MissingActivity() {
  return <><h1>Activity not found</h1><Link className="admin-button" to="/organiser">Back to dashboard</Link></>;
}

export default function OrganiserArea() {
  const [activities, setActivities] = useState([]);
  const [notice, setNotice] = useState("");
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const editing = pathname.startsWith("/organiser/edit/");

  useEffect(() => {
    fetchActivities({ mine: true })
      .then((data) => setActivities(data))
      .catch((err) => setNotice(err.message));
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  async function saveActivity(fields, existing) {
    const payload = {
      title: fields.title,
      description: fields.description,
      date: `${fields.date}T${fields.time}:00`,
      location: fields.district ? `${fields.venue}, ${fields.district}` : fields.venue,
      cost: fields.cost === "" ? "0.00" : fields.cost,
    };

    try {
      if (existing) {
        const updated = await updateActivity(existing.id, payload);
        setActivities((prev) => prev.map((item) => (item.id === existing.id ? updated : item)));
        setNotice("Activity updated.");
      } else {
        const created = await createActivity(payload);
        setActivities((prev) => [...prev, created]);
        setNotice("Activity saved.");
      }
      navigate("/organiser", { replace: true });
    } catch (err) {
      setNotice(err.message);
    }
  }

  function confirmActivity(activity) {
    setActivities((prev) =>
      prev.map((item) => (item.id === activity.id ? { ...item, confirmed: confirmationDate() } : item))
    );
    setNotice(activity.title + " was confirmed.");
  }

  async function deleteActivity(activity) {
    try {
      await removeActivity(activity.id);
      setActivities((prev) => prev.filter(({ id }) => id !== activity.id));
      setNotice(activity.title + " was deleted.");
    } catch (err) {
      setNotice(err.message);
    }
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