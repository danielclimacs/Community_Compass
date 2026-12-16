import { CalendarDays, Check, Ellipsis } from "lucide-react";
import { Link } from "react-router-dom";
import { formatActivityDate } from "./adminActivities";

function AdminPendingDashboard({ activities, query, approved = false, notice }) {
  const status = approved ? "approved" : "pending";
  const search = query.toLowerCase();
  const shown = activities.filter(({ status: itemStatus, title, organiser }) =>
    itemStatus === status && (title + " " + organiser).toLowerCase().includes(search),
  );
  const params = new URLSearchParams();
  if (approved) params.set("from", "approved");
  if (query) params.set("q", query);
  const searchSuffix = params.size ? "?" + params : "";

  return (
    <>
      <header className="admin-page-heading">
        <h1>Admin Review</h1>
        <p>Review and approve activities submitted by organisers</p>
      </header>
      <p className="admin-notice" role="note">
        Sample activities are demo data; review decisions are saved only in this browser, not in the backend.
      </p>
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <section className="admin-panel" aria-labelledby="admin-activity-list-title">
        <h2 className="admin-panel-heading" id="admin-activity-list-title">
          {approved ? "Approved Activities" : "Pending Activities"} ({shown.length})
        </h2>
        {shown.length ? (
          <ul className="admin-activity-list">
            {shown.map((activity) => (
              <li className="admin-activity-row" key={activity.id}>
                <img className="admin-activity-photo" src={activity.image} alt="" width="170" height="170" />
                <div className="admin-row-details">
                  <h3>{activity.title}</h3>
                  <p>Submitted by: {activity.organiser}</p>
                  <p className="admin-activity-date">
                    <CalendarDays aria-hidden="true" />
                    <span><time dateTime={activity.date}>{formatActivityDate(activity.date)}</time> | {activity.time}</span>
                  </p>
                </div>
                <div className="admin-row-action">
                  {approved && <span className="admin-status"><Check size={18} aria-hidden="true" /> Approved</span>}
                  <Link
                    className={approved ? "admin-icon-link" : "admin-button admin-button-review"}
                    to={"/admin/review/" + activity.id + searchSuffix}
                    aria-label={(approved ? "View " : "Review ") + activity.title}
                  >
                    {approved ? <Ellipsis aria-hidden="true" /> : "Review Activity"}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="admin-empty">
            <p>{query ? "No activities match your search." : approved ? "No activities have been approved yet." : "There are no activities waiting for review."}</p>
            {query && <Link className="admin-button" to={approved ? "/admin/approved" : "/admin"}>Clear search</Link>}
          </div>
        )}
      </section>
    </>
  );
}

export default AdminPendingDashboard;
