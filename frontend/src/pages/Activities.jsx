import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, MapPin } from "lucide-react";
import { apiRequest } from "../services/api";

const PAGE_SIZE = 5;

function ActivityCard({ activity }) {
  const date = new Date(activity.date);

  return (
    <article className="activity-list-card">
      <div className="activity-list-image">
        {activity.image_url && (
          <img src={activity.image_url} alt={activity.title} loading="lazy" />
        )}
        <div className="activity-date-badge">
          <span>{date.toLocaleDateString(undefined, { month: "short" })}</span>
          <strong>{date.toLocaleDateString(undefined, { day: "2-digit" })}</strong>
        </div>
      </div>

      <div className="activity-list-content">
        <div className="activity-list-details">
          <h2>{activity.title}</h2>
          <p>{activity.description}</p>
          <Link
            to={`/activities/${activity.id}`}
            className="activity-learn-more"
          >
            Learn More
          </Link>
        </div>

        <div className="activity-list-footer">
          <div className="activity-list-info">
            <span>
              <Clock size={15} />
              {date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
            </span>
            <span>
              <MapPin size={15} />
              {activity.location}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Activities() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    apiRequest("/api/activities/")
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the activities API.");
        }
        if (active) setActivities(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const query = search.trim().toLocaleLowerCase();
  const upcomingActivities = activities
    .filter((activity) => {
      const timestamp = Date.parse(activity.date);
      return Number.isFinite(timestamp) && timestamp >= Date.now();
    })
    .sort((first, second) => Date.parse(first.date) - Date.parse(second.date))
    .filter((activity) => (
      !query
      || activity.title.toLocaleLowerCase().includes(query)
      || activity.description.toLocaleLowerCase().includes(query)
      || activity.location.toLocaleLowerCase().includes(query)
    ));
  const totalPages = Math.ceil(upcomingActivities.length / PAGE_SIZE);
  const firstVisiblePage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
  const pageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => firstVisiblePage + index,
  );
  const paginatedActivities = upcomingActivities.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <main className="activities-page">
      <div className="activities-page-container">

        <h1 className="activities-page-title">
          Let's Help You Pick an Activity
        </h1>

        <form className="activities-toolbar" onSubmit={(event) => event.preventDefault()}>
          <div className="activity-search">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search..."
              aria-label="Search activities"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <button className="activity-search-button" type="submit">
            Search
          </button>
        </form>

        {loading && <p role="status">Loading activities...</p>}
        {error && <p role="alert">Unable to load activities: {error}</p>}
        {!loading && !error && upcomingActivities.length === 0 && (
          <p>{query ? "No activities match your search." : "No upcoming activities found."}</p>
        )}
        {!loading && !error && upcomingActivities.length > 0 && (
          <div className="activities-list">
            {paginatedActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
        {!loading && !error && totalPages > 1 && (
          <nav className="activities-pagination" aria-label="Activity pages">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                className={page === currentPage ? "active-page" : undefined}
                aria-current={page === currentPage ? "page" : undefined}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </nav>
        )}

      </div>
    </main>
  );
}

export default Activities;
