import { Link, useParams } from "react-router-dom";
import { upcomingActivities } from "../data/upcomingActivities";

export default function ActivityDetails() {
  const { activityId } = useParams();
  const activity = upcomingActivities.find(({ id }) => String(id) === activityId);
  return (
    <article className="page-container">
      <h1>{activity?.title ?? "Activity not found"}</h1>
      {activity && (
        <>
          <p>{activity.description}</p>
          <p>{activity.day} {activity.month} · {activity.time} · {activity.location}</p>
        </>
      )}
      <Link to="/activities" className="view-all">Back to activities</Link>
    </article>
  );
}
