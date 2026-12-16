import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, MapPin, SlidersHorizontal } from "lucide-react";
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

  // Filter panel
  const [showFilters, setShowFilters] = useState(false);

  // Filter selections
  const [selectedDate, setSelectedDate] = useState("Any date");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All venues");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCost, setSelectedCost] = useState("Any price");

  // Fetch activities from Django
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

  // Toggle category selection
  const toggleCategory = (category) => {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );

    setCurrentPage(1);
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedDate("Any date");
    setDateFrom("");
    setDateTo("");
    setSelectedLocation("All venues");
    setSelectedCategories([]);
    setSelectedCost("Any price");
    setCurrentPage(1);
  };

  // Get unique locations from activities
  const locations = [
    "All venues",
    ...new Set(activities.map((activity) => activity.location).filter(Boolean)),
  ];
  const categories = [
    ...new Set(
      activities.flatMap((activity) =>
        (activity.categories || [])
          .map((category) =>
            typeof category === "string" ? category : category.name
          )
          .filter(Boolean)
      )
    ),
  ].sort((first, second) => first.localeCompare(second));

  // Search and filter activities
  const query = search.trim().toLocaleLowerCase();

  const upcomingActivities = activities
    .filter((activity) => {
      const timestamp = Date.parse(activity.date);
      return Number.isFinite(timestamp) && timestamp >= Date.now();
    })
    .sort((first, second) =>
      Date.parse(first.date) - Date.parse(second.date)
    )
    .filter((activity) => {
      // Search
      const matchesSearch =
        !query ||
        activity.title?.toLocaleLowerCase().includes(query) ||
        activity.description?.toLocaleLowerCase().includes(query) ||
        activity.location?.toLocaleLowerCase().includes(query);

      // Date
      const activityDate = new Date(activity.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const endOfToday = new Date(today);
      endOfToday.setHours(23, 59, 59, 999);

      const startOfWeek = new Date(today);
      const day = startOfWeek.getDay();
      startOfWeek.setDate(startOfWeek.getDate() - (day === 0 ? 6 : day - 1));

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(endOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      let matchesDate = true;

      if (selectedDate === "Today") {
        matchesDate =
          activityDate >= today && activityDate <= endOfToday;
      } else if (selectedDate === "This week") {
        matchesDate =
          activityDate >= startOfWeek && activityDate <= endOfWeek;
      }

      if (dateFrom) {
        matchesDate =
          matchesDate &&
          activityDate >= new Date(`${dateFrom}T00:00:00`);
      }

      if (dateTo) {
        matchesDate =
          matchesDate &&
          activityDate <= new Date(`${dateTo}T23:59:59.999`);
      }

      // Location
      const matchesLocation =
        selectedLocation === "All venues" ||
        activity.location === selectedLocation;

      // Categories
      const activityCategoryNames = (activity.categories || []).map(
        (category) =>
          typeof category === "string" ? category : category.name
      );

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.some((category) =>
          activityCategoryNames.includes(category)
        );

      // Cost
      const matchesCost =
        selectedCost === "Any price" ||
        (activity.cost !== null &&
          activity.cost !== undefined &&
          Number(activity.cost) === 0);

      return (
        matchesSearch &&
        matchesDate &&
        matchesLocation &&
        matchesCategory &&
        matchesCost
      );
    });

  // Pagination
  const totalPages = Math.ceil(upcomingActivities.length / PAGE_SIZE);

  const safeCurrentPage = Math.max(
    1,
    Math.min(currentPage, Math.max(totalPages, 1))
  );

  const firstVisiblePage = Math.max(
    1,
    Math.min(safeCurrentPage - 1, totalPages - 2)
  );

  const pageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => firstVisiblePage + index
  );

  const paginatedActivities = upcomingActivities.slice(
    (safeCurrentPage - 1) * PAGE_SIZE,
    safeCurrentPage * PAGE_SIZE
  );

  return (
    <main className="activities-page">
      <div className="activities-page-container">

        <h1 className="activities-page-title">
          Let's Help You Pick an Activity
        </h1>

        {/* Search and filter toolbar */}
        <form
          className="activities-toolbar"
          onSubmit={(event) => {
            event.preventDefault();
            setCurrentPage(1);
          }}
        >
          <button
            className={`filter-button ${showFilters ? "filter-active" : ""}`}
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
          >
            <SlidersHorizontal size={15} />
            Filter
          </button>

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

        {/* Expandable filter panel */}
        {showFilters && (
          <section className="activity-filter-panel">

            <div className="filter-panel-header">
              <h2>Filter activities</h2>

              <button type="button" onClick={resetFilters}>
                Clear all
              </button>
            </div>

            {/* Date */}
            <div className="filter-group">
              <h3>Date</h3>

              <div className="filter-options">
                {["Any date", "Today", "This week"].map((date) => (
                  <button
                    key={date}
                    type="button"
                    className={selectedDate === date ? "selected" : ""}
                    onClick={() => {
                      setSelectedDate(date);
                      setCurrentPage(1);
                    }}
                  >
                    {date}
                  </button>
                ))}
              </div>

              <div className="filter-date-range">
                <label>
                  <span>From</span>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(event) => {
                      setDateFrom(event.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </label>

                <label>
                  <span>To</span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(event) => {
                      setDateTo(event.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Location */}
            <div className="filter-group">
              <h3>Location</h3>

              <select
                value={selectedLocation}
                onChange={(event) => {
                  setSelectedLocation(event.target.value);
                  setCurrentPage(1);
                }}
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Activity categories */}
            <div className="filter-group">
              <h3>Activity type</h3>

              <div className="filter-options">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={
                      selectedCategories.includes(category)
                        ? "selected"
                        : ""
                    }
                    onClick={() => toggleCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Cost */}
            <div className="filter-group">
              <h3>Cost</h3>

              <div className="filter-options">
                {["Any price", "Free only"].map((cost) => (
                  <button
                    key={cost}
                    type="button"
                    className={selectedCost === cost ? "selected" : ""}
                    onClick={() => {
                      setSelectedCost(cost);
                      setCurrentPage(1);
                    }}
                  >
                    {cost}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="filter-panel-actions">
              <button
                type="button"
                className="reset-filter-button"
                onClick={resetFilters}
              >
                Reset
              </button>

              <button
                type="button"
                className="apply-filter-button"
                onClick={() => setShowFilters(false)}
              >
                Apply filters
              </button>
            </div>

          </section>
        )}

        {/* Loading and errors */}
        {loading && <p role="status">Loading activities...</p>}

        {error && (
          <p role="alert">
            Unable to load activities: {error}
          </p>
        )}

        {!loading && !error && upcomingActivities.length === 0 && (
          <p>
            {query
              ? "No activities match your search or filters."
              : "No upcoming activities found."}
          </p>
        )}

        {/* Activity cards */}
        {!loading && !error && upcomingActivities.length > 0 && (
          <div className="activities-list">
            {paginatedActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <nav
            className="activities-pagination"
            aria-label="Activity pages"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={safeCurrentPage === 1}
            >
              Previous
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                className={
                  page === safeCurrentPage ? "active-page" : undefined
                }
                aria-current={
                  page === safeCurrentPage ? "page" : undefined
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={safeCurrentPage === totalPages}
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
