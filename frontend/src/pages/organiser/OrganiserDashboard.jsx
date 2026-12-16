import { useRef, useState } from "react";
import { CalendarDays, Check, Clock, Image, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { formatActivityDate } from "../admin/adminActivities";
import { activityImages } from "./organiserActivities";

export default function OrganiserDashboard({ activities, query, notice, onConfirm, onDelete }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const feedback = useRef(null);
  const shown = activities.filter(({ title, venue, location }) => (title + " " + (venue || location || "")).toLowerCase().includes(query.toLowerCase()));

  function deleteSelected() {
    dialog.current.close();
    onDelete(selected);
    setSelected(null);
    feedback.current.focus();
  }

  return (
    <>
      <header className="admin-page-heading">
        <h1>Organiser Dashboard</h1>
        <p>Manage your activities and keep your information up to date.</p>
      </header>
      <p className="admin-notice" role="note">
        Confirming an activity is a local demo action and is not saved to the backend.
      </p>
      <div ref={feedback} tabIndex={-1} role="status">{notice && <p className="admin-notice">{notice}</p>}</div>
      <section className="admin-panel" aria-labelledby="organiser-list-heading">
        <h2 className="admin-panel-heading" id="organiser-list-heading">My Activities</h2>
        {shown.length ? (
          <ul className="admin-activity-list">
            {shown.map((activity) => (
              <li className="admin-activity-row organiser-row" key={activity.id}>
                {activityImages[activity.image]
                  ? <img className="admin-activity-photo" src={activityImages[activity.image]} alt="" width="170" height="170" />
                  : <div className="admin-activity-photo organiser-placeholder" aria-hidden="true"><Image size={34} /></div>}
                <div className="admin-row-details organiser-row-details">
                  <h3>{activity.title}</h3>
                  <div className="organiser-date-status">
                    <p className="admin-activity-date"><CalendarDays aria-hidden="true" /><time dateTime={activity.date}>{formatActivityDate(activity.date.slice(0, 10))}</time></p>
                    <span className={"admin-status" + (activity.confirmed ? "" : " organiser-status-due")}>
                      {activity.confirmed ? <><Check size={17} aria-hidden="true" /> Published</> : <><Clock size={17} aria-hidden="true" /> Needs Confirmation</>}
                    </span>
                  </div>
                  {activity.confirmed && <p className="organiser-last-confirmed">Last confirmed: <time dateTime={activity.confirmed}>{formatActivityDate(activity.confirmed)}</time></p>}
                </div>
                <div className="organiser-row-actions">
                  <Link className="admin-button" to={"/organiser/edit/" + activity.id} aria-label={"Edit " + activity.title}>
                    <Pencil size={16} aria-hidden="true" /> Edit
                  </Link>
                  <button className="admin-button" type="button" onClick={() => onConfirm(activity)} aria-label={"Confirm " + activity.title}>
                    <Check size={18} aria-hidden="true" /> Confirm
                  </button>
                  <button className="admin-button organiser-delete" type="button" aria-label={"Delete " + activity.title} onClick={() => {
                    setSelected(activity);
                    dialog.current.showModal();
                  }}>
                    <Trash2 size={16} aria-hidden="true" /> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="admin-empty">
            <p>{query ? "No activities match your search." : "You haven’t created any activities yet."}</p>
            <Link className="admin-button" to={query ? "/organiser" : "/organiser/create"}>{query ? "Clear search" : "Create Activity"}</Link>
          </div>
        )}
      </section>
      <dialog ref={dialog} className="admin-dialog" aria-labelledby="organiser-delete-title">
        <h2 id="organiser-delete-title">Delete this activity?</h2>
        <p>{selected?.title} will be removed from My Activities.</p>
        <form method="dialog" className="admin-review-actions">
          <button autoFocus className="admin-button">Cancel</button>
          <button type="button" className="admin-button admin-button-reject" onClick={deleteSelected}>Delete activity</button>
        </form>
      </dialog>
    </>
  );
}
