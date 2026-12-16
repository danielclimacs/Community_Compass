import { useRef } from "react";
import { CalendarDays, Check, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { formatActivityDate } from "./adminActivities";

function AdminReviewActivity({ activities, returnTo, onDecision }) {
  const { activityId } = useParams();
  const activity = activities.find(({ id }) => id === activityId);
  const rejectDialog = useRef(null);

  if (!activity) {
    return (
      <>
        <h1>Activity not found</h1>
        <Link className="admin-button" to={returnTo}>Back to activities</Link>
      </>
    );
  }

  return (
    <>
      <header className="admin-page-heading"><h1>Review Activity</h1></header>
      <article className="admin-panel admin-review-card" aria-labelledby="admin-review-title">
        <div className="admin-review-grid">
          <div>
            <div className="admin-review-summary">
              <img className="admin-activity-photo" src={activity.image} alt="" width="170" height="170" />
              <div>
                <h2 id="admin-review-title">{activity.title}</h2>
                <p className="admin-activity-date">
                  <CalendarDays aria-hidden="true" />
                  <span><time dateTime={activity.date}>{formatActivityDate(activity.date)}</time> | {activity.time}</span>
                </p>
                <p>Submitted by: {activity.organiser}</p>
              </div>
            </div>
            <div className="admin-description">
              <h3>Description</h3>
              <p>{activity.description}</p>
            </div>
          </div>
          <dl className="admin-review-facts">
            <div><dt>Category</dt><dd>{activity.category}</dd></div>
            <div><dt>Cost</dt><dd>{activity.cost}</dd></div>
            <div><dt>Support</dt><dd>{activity.support}</dd></div>
          </dl>
        </div>
        <div className="admin-review-actions">
          <Link className="admin-button" to={returnTo}>Back</Link>
          {activity.status === "pending" ? (
            <>
              <button type="button" className="admin-button admin-button-approve" onClick={() => onDecision(activity, "approved")}>
                <Check size={20} aria-hidden="true" /> Approve
              </button>
              <button type="button" className="admin-button admin-button-reject" onClick={() => rejectDialog.current.showModal()}>
                <X size={20} aria-hidden="true" /> Reject
              </button>
            </>
          ) : (
            <span className={"admin-status" + (activity.status === "rejected" ? " admin-button-reject" : "")}>
              {activity.status === "approved" ? <><Check size={18} aria-hidden="true" /> Approved</> : <><X size={18} aria-hidden="true" /> Rejected</>}
            </span>
          )}
        </div>
      </article>
      <dialog ref={rejectDialog} className="admin-dialog" aria-labelledby="admin-reject-title">
        <h2 id="admin-reject-title">Reject this activity?</h2>
        <p>{activity.title} will be removed from the pending list.</p>
        <form method="dialog" className="admin-review-actions">
          <button autoFocus className="admin-button">Cancel</button>
          <button type="button" className="admin-button admin-button-reject" onClick={() => {
            rejectDialog.current.close();
            onDecision(activity, "rejected");
          }}>Reject activity</button>
        </form>
      </dialog>
    </>
  );
}

export default AdminReviewActivity;
