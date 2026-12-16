import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { fetchActivities } from "../services/api";

function formatDateTime(isoString) {
  const dateObj = new Date(isoString);
  return {
    date: dateObj.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    time: dateObj.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    fetchActivities({
      search,
      location,
      date: dateFilter,
      free_only: freeOnly,
    })
      .then((data) => {
        if (!ignore) setActivities(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || "Failed to load activities.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [search, location, dateFilter, freeOnly]);

  function clearFilters() {
    setSearch("");
    setLocation("");
    setDateFilter("");
    setFreeOnly(false);
  }

  return (
    <div className="page-container">
      <h1>Upcoming Activities</h1>
      <p>Discover dementia-friendly activities in your community.</p>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
        <input
          type="text"
          placeholder="Search title, description, location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search activities"
        />
        <input
          type="text"
          placeholder="Filter by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          aria-label="Filter by location"
        />
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          aria-label="Filter by date"
        >
          <option value="">All dates</option>
          <option value="today">Today</option>
          <option value="this_week">This week</option>
        </select>
        <label style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <input
            type="checkbox"
            checked={freeOnly}
            onChange={(e) => setFreeOnly(e.target.checked)}
          />
          Free only
        </label>
        {(search || location || dateFilter || freeOnly) && (
          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {error && <p role="alert">{error}</p>}
      {loading ? (
        <p>Loading activities...</p>
      ) : activities.length === 0 ? (
        <p>No activities match your filters.</p>
      ) : (
        <div className="activities-grid">
          {activities.map((activity) => {
            const { date, time } = formatDateTime(activity.date);
            const costLabel =
              !activity.cost || Number(activity.cost) === 0 ? "Free" : `€${activity.cost}`;

            return (
              <article className="activity-card" key={activity.id}>
                <div className="activity-content">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                  <div className="activity-footer">
                    <div className="activity-info">
                      <CalendarDays size={17} />
                      <span>{date}</span>
                    </div>
                    <div className="activity-info">
                      <Clock size={17} />
                      <span>{time}</span>
                    </div>
                    <div className="activity-info location">
                      <MapPin size={17} />
                      <span>{activity.location}</span>
                    </div>
                    <span>{costLabel}</span>
                    <Link to={`/activities/${activity.id}`} className="learn-more">
                      Learn More
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}