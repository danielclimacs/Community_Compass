import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchActivity } from "../services/api";

export default function ActivityDetails() {
  const { activityId } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    fetchActivity(activityId)
      .then((data) => {
        if (!ignore) setActivity(data);
      })
      .catch(() => {
        if (!ignore) setError("Activity not found.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [activityId]);

  if (loading) {
    return (
      <article className="page-container">
        <p>Loading activity...</p>
      </article>
    );
  }

  const dateObj = activity ? new Date(activity.date) : null;
  const formattedDate = dateObj
    ? dateObj.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const formattedTime = dateObj
    ? dateObj.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : "";
  const costLabel =
    activity && (!activity.cost || Number(activity.cost) === 0)
      ? "Free"
      : `€${activity?.cost}`;

  return (
    <article className="page-container">
      <h1>{activity?.title ?? error ?? "Activity not found"}</h1>
      {activity && (
        <>
          <p>{activity.description}</p>
          <p>
            {formattedDate} · {formattedTime} · {activity.location} · {costLabel}
          </p>
        </>
      )}
      <Link to="/activities" className="view-all">
        Back to activities
      </Link>
    </article>
  );
}