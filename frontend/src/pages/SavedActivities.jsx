import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, MapPin, Printer } from "lucide-react";
import Navbar from "../components/Navbar";
import { getSavedActivities, removeSavedActivity } from "../services/savedActivities";
import "./savedActivities.css";

function formatActivity(activity) {
  const date = new Date(activity.date);
  return {
    ...activity,
    month: date.toLocaleDateString("en-GB", { month: "short" }),
    day: date.toLocaleDateString("en-GB", { day: "2-digit" }),
    time: date.toLocaleTimeString("en-GB", { timeStyle: "short" }),
  };
}

function SavedCard({ activity, onRemove }) {
  const [showNotice, setShowNotice] = useState(false);
  const [removal, setRemoval] = useState("idle");
  const { id, title, description, image, month, day, time, location } = activity;

  async function handleRemove() {
    setRemoval("pending");
    try {
      await removeSavedActivity(id);
      onRemove();
    } catch {
      setRemoval("failed");
    }
  }

  return (
    <article className="saved-card">
      <div className="saved-media">
        {image ? <img src={image} alt="" /> : (
          <div className="saved-placeholder" aria-hidden="true">
            <CalendarDays size={48} strokeWidth={1.4} />
          </div>
        )}
        <span className="saved-date">{month}<br />{day}</span>
        <div className="saved-meta">
          <span><Clock size={23} strokeWidth={1.4} aria-hidden="true" />{time}</span>
          <span><MapPin size={25} aria-hidden="true" />{location}</span>
        </div>
      </div>
      <div className="saved-details">
        <h2>{title}</h2>
        <p>{description}</p>
        <Link to={`/activities/${id}`} aria-label={`Learn more about ${title}`}>Learn More</Link>
        <div className="saved-actions">
          <button type="button" onClick={handleRemove} disabled={removal === "pending"}
            aria-label={`Remove ${title} from saved`}>
            {removal === "pending" ? "Removing…" : "Remove from saved"}
          </button>
          {/* TODO: Replace this button with the (hopefully) reusable RegisterButton component once it’s available. */}
          <button type="button" className="primary-button" onClick={() => setShowNotice(true)}>
            Register
          </button>
        </div>
        {removal === "failed" && <p role="alert">Couldn’t remove this activity. Please try again.</p>}
        {showNotice && <p role="status">Registration is not available yet.</p>}
      </div>
    </article>
  );
}

function SavedActivities() {
  const [saved, setSaved] = useState([]);
  const [status, setStatus] = useState("loading");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (status !== "loading") return;
    let ignore = false;
    getSavedActivities()
      .then(activities => {
        if (ignore) return;
        setSaved(activities.map(formatActivity));
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("failed");
      });
    return () => { ignore = true; };
  }, [status]);

  useEffect(() => {
    function updatePrintTime() {
      const timestamp = new Date().toLocaleString("de-DE", {
        dateStyle: "medium",
        timeStyle: "short",
      }).replace(":", ".");
      document.documentElement.style.setProperty("--saved-print-time", `"Printed ${timestamp}"`);
    }

    window.addEventListener("beforeprint", updatePrintTime);
    return () => {
      window.removeEventListener("beforeprint", updatePrintTime);
      document.documentElement.style.removeProperty("--saved-print-time");
    };
  }, []);

  const visible = saved.filter(({ title, description, location }) =>
    [title, description, location].some(value => value.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="saved-page">
      <Navbar onSearch={setQuery} searchValue={query} />
      <main>
        <header>
          <h1>Saved Activities</h1>
          <div className="saved-toolbar">
            <button
              type="button"
              className="primary-button"
              disabled={!visible.length}
              onClick={() => window.print()}
            >
              <Printer size={18} aria-hidden="true" />
              {query ? "Print Results" : "Print Summary"}
            </button>
            <Link className="primary-button" to="/activities">Browse Activities</Link>
          </div>
        </header>
        <p>Your favourite activities, all in one place. Come back whenever you’re ready to join.</p>
        {status === "loading" && <p className="saved-count" role="status">Loading saved activities…</p>}
        {status === "failed" && (
          <p className="saved-count" role="alert">
            Couldn’t load your saved activities.{" "}
            <button type="button" onClick={() => setStatus("loading")}>Try again</button>
          </p>
        )}
        {status === "ready" && (
          <p className="saved-count" role="status">
            {visible.length} saved {visible.length === 1 ? "activity" : "activities"}
            {query && <> matching “{query}” <button type="button" onClick={() => setQuery("")}>Clear search</button></>}
          </p>
        )}
        {visible.map(activity => (
          <SavedCard
            key={activity.id}
            activity={activity}
            onRemove={() => setSaved(current => current.filter(item => item.id !== activity.id))}
          />
        ))}
        <div className="saved-summary">
          {visible.map(({ id, title, day, month, time, location, description }) => (
            <article key={id}>
              <h2>{title}</h2>
              <p><strong>{day} {month} at {time}</strong> · {location}</p>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default SavedActivities;
