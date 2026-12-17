import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  UserRound,
  Phone,
  Mail,
  Heart,
  Printer,
  ArrowLeft,
} from "lucide-react";
import { apiRequest } from "../services/api";
import { savedActivities } from "./savedActivitiesData";

function formatCost(cost) {
  if (cost === null || cost === undefined) return "Cost not specified";
  if (Number(cost) === 0) return "Free";

  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "EUR",
  }).format(Number(cost));
}

export default function ActivityDetails() {
  const { activityId } = useParams();
  const [activity, setActivity] = useState(null);
  const [organiser, setOrganiser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setActivity(null);
    setOrganiser(null);
    setError(null);
    setLoading(true);

    async function loadActivity() {
      try {
        const activityData = savedActivities.find(({ id }) => id === activityId)
          ?? await apiRequest(`/api/activities/${activityId}/`);
        const organiserData = activityData.organiser || null;

        if (active) {
          setActivity(activityData);
          setOrganiser(organiserData);
        }
      } catch (requestError) {
        if (active) setError(requestError);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadActivity();

    return () => {
      active = false;
    };
  }, [activityId]);

  const date = activity ? new Date(activity.date) : null;
  const hasContactDetails = organiser?.phone_number || organiser?.email;

  useEffect(() => {
    if (activity?.title) {
      document.title = `${activity.title} | Activity`;
    } else if (error?.status === 404) {
      document.title = "Activity not found | Activity";
    }
  }, [activity, error]);

  return (
    <main className="activity-details-page">
      <div className="activity-details-container">
        <Link to="/activities" className="back-to-activities">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to activities</span>
        </Link>

        {loading && <p role="status">Loading activity...</p>}
        {!loading && error?.status === 404 && <h1>Activity not found</h1>}
        {!loading && error && error.status !== 404 && (
          <p role="alert">Unable to load activity: {error.message}</p>
        )}
        {!loading && !error && activity && (
          <>
            <section className="activity-overview">
              {activity.image_url && (
                <div className="activity-overview-image">
                  <img src={activity.image_url} alt={activity.title} />
                </div>
              )}

              <div className="activity-overview-content">
                <h1>{activity.title}</h1>
                <div className="activity-tags">
                  {activity.categories?.map((category) => (
                    <span className="activity-tag category-tag" key={category.id}>
                      {category.name}
                    </span>
                  ))}
                  <span className="activity-tag free-tag">{formatCost(activity.cost)}</span>
                </div>
                <p className="activity-overview-description">{activity.description}</p>

                <div className="activity-action-buttons">
                  <button className="save-activity-button" type="button">
                    <Heart size={14} />
                    Save Activity
                  </button>
                  <button
                    className="print-details-button"
                    type="button"
                    onClick={() => window.print()}
                  >
                    <Printer size={14} />
                    Print Details
                  </button>
                </div>
              </div>
            </section>

            <section className="activity-information-grid">
              <article className="information-card">
                <h2>Activity Details</h2>
                <div className="information-divider" />
                <ul className="information-list">
                  <li>
                    <CalendarDays size={16} />
                    <span>{date.toLocaleDateString(undefined, {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}</span>
                  </li>
                  <li>
                    <Clock size={16} />
                    <span>{date.toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}</span>
                  </li>
                  <li>
                    <MapPin size={16} />
                    <span>{activity.location}</span>
                  </li>
                  <li className="organised-by">
                    <UserRound size={16} />
                    <span>
                      Organised by
                      <strong>{organiser?.name || "Organiser information unavailable"}</strong>
                    </span>
                  </li>
                </ul>
              </article>

              <article className="information-card">
                <h2>Organiser Contact</h2>
                <div className="information-divider" />
                <ul className="information-list">
                  <li>
                    <UserRound size={16} />
                    <span>{organiser?.name || "Organiser information unavailable"}</span>
                  </li>
                  {organiser?.phone_number && (
                    <li>
                      <Phone size={16} />
                      <span>{organiser.phone_number}</span>
                    </li>
                  )}
                  {organiser?.email && (
                    <li>
                      <Mail size={16} />
                      <span>{organiser.email}</span>
                    </li>
                  )}
                  {!hasContactDetails && (
                    <li>No contact details available.</li>
                  )}
                </ul>
              </article>
            </section>
          </>
        )}

      </div>
    </main>
  );
}