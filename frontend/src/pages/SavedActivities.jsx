import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import { upcomingActivities } from "../data/upcomingActivities";
import "./savedActivities.css";

const initialSaved = upcomingActivities.filter(({ id }) => id === 1 || id === 3);

function SavedCard({ activity, onRemove }) {
  const [showNotice, setShowNotice] = useState(false);
  const { id, title, description, image, month, day, time, location } = activity;

  return (
    <article className="saved-card">
      <div className="saved-media">
        <img src={image} alt="" />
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
          <button type="button" onClick={onRemove} aria-label={`Remove ${title} from saved`}>
            Remove from saved
          </button>
          <button type="button" className="primary-button" onClick={() => setShowNotice(true)}>
            Register
          </button>
        </div>
        {showNotice && <p role="status">Registration is not available yet.</p>}
      </div>
    </article>
  );
}

function SavedActivities() {
  const [saved, setSaved] = useState(initialSaved);
  const [query, setQuery] = useState("");
  const visible = saved.filter(({ title, description, location }) =>
    [title, description, location].some(value => value.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="saved-page">
      <Navbar onSearch={setQuery} searchValue={query} />
      <main>
        <header>
          <h1>Saved Activities</h1>
          <Link className="primary-button" to="/activities">Browse Activities</Link>
        </header>
        <p>Your favourite activities, all in one place. Come back whenever you’re ready to join.</p>
        <p className="saved-count" role="status">
          {visible.length} saved {visible.length === 1 ? "activity" : "activities"}
          {query && <> matching “{query}” <button type="button" onClick={() => setQuery("")}>Clear search</button></>}
        </p>
        {visible.map(activity => (
          <SavedCard
            key={activity.id}
            activity={activity}
            onRemove={() => setSaved(saved.filter(item => item.id !== activity.id))}
          />
        ))}
        <p className="saved-hint">Save an activity while browsing to find it here later.</p>
      </main>
    </div>
  );
}

export default SavedActivities;
