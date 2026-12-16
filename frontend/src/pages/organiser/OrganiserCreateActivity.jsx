import { useState } from "react";
import { Link } from "react-router-dom";
import { accessibilityOptions } from "./organiserActivities";

const categories = ["Social Activity", "Physical Activity", "Arts & Crafts", "Music", "Support Group", "Other"];
const districts = ["Innere Stadt", "Urfahr", "Dornach-Auhof", "Bindermichl-Keferfeld", "Ebelsberg", "Other"];

export default function OrganiserCreateActivity({ activity, onSave }) {
  const [error, setError] = useState("");

  function submit(formEvent) {
    formEvent.preventDefault();
    const data = new FormData(formEvent.currentTarget);
    const get = (name) => String(data.get(name) || "").trim();
    for (const [field, label] of [["title", "a title"], ["description", "a description"], ["venue", "a venue"]]) {
      if (!get(field)) {
        setError("Enter " + label + ".");
        formEvent.currentTarget.elements.namedItem(field).focus();
        return;
      }
    }

    const source = get("source");
    if (source && !/^https?:\/\//i.test(source)) {
      setError("Enter a source link starting with https:// or http://.");
      formEvent.currentTarget.elements.namedItem("source").focus();
      return;
    }

    onSave({
      title: get("title"), description: get("description"), category: get("category"),
      date: get("date"), time: get("time"), venue: get("venue"), district: get("district"),
      cost: get("cost"), accessibility: data.getAll("accessibility"), support: get("support"), source,
    }, activity);
  }

  return (
    <>
      <header className="admin-page-heading organiser-form-heading"><h1>{activity ? "Edit Activity" : "Create Activity"}</h1></header>
      <p className="admin-notice" role="note">
        Category, accessibility, support and source-link fields are not saved yet.
      </p>
      <form className="organiser-form admin-panel" onSubmit={submit}>
        {error && <p className="organiser-form-error" role="alert">{error}</p>}
        <div className="organiser-form-row">
          <label htmlFor="organiser-title">Title *</label>
          <input id="organiser-title" name="title" required maxLength={200} defaultValue={activity?.title} />
        </div>
        <div className="organiser-form-row">
          <label htmlFor="organiser-description">Description *</label>
          <textarea id="organiser-description" name="description" rows={3} required defaultValue={activity?.description} />
        </div>
        <div className="organiser-form-row">
          <label htmlFor="organiser-category">Category</label>
          <select id="organiser-category" name="category" defaultValue={activity?.category || ""}>
            <option value="">Select a category</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
        <fieldset className="organiser-form-group">
          <legend>Date / Time *</legend>
          <div className="organiser-form-split">
            <input name="date" type="date" aria-label="Activity date" required defaultValue={activity?.date?.slice(0, 10)} />
            <input name="time" type="time" aria-label="Activity time" required defaultValue={activity?.date?.includes("T") ? activity.date.slice(11, 16) : activity?.time} />
          </div>
        </fieldset>
        <div className="organiser-form-row">
          <label htmlFor="organiser-venue">Venue *</label>
          <input id="organiser-venue" name="venue" required maxLength={200} defaultValue={activity?.venue || activity?.location} />
        </div>
        <div className="organiser-form-row">
          <label htmlFor="organiser-district">District</label>
          <select id="organiser-district" name="district" defaultValue={activity?.district || ""}>
            <option value="">Select a district</option>
            {districts.map((district) => <option key={district}>{district}</option>)}
          </select>
        </div>
        <div className="organiser-form-row">
          <label htmlFor="organiser-cost">Cost (€)</label>
          <input id="organiser-cost" name="cost" type="number" min="0" step="0.01" placeholder="0 if free" defaultValue={activity?.cost} />
        </div>
        <fieldset className="organiser-form-group">
          <legend>Accessibility</legend>
          <div className="organiser-form-choices">
            {accessibilityOptions.map((option) => (
              <label key={option}>
                <input type="checkbox" name="accessibility" value={option} defaultChecked={activity?.accessibility?.includes(option)} />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="organiser-form-row">
          <label htmlFor="organiser-support">Support</label>
          <input id="organiser-support" name="support" defaultValue={activity?.support} />
        </div>
        <div className="organiser-form-row">
          <label htmlFor="organiser-source">Source link <span>(optional)</span></label>
          <input id="organiser-source" name="source" type="url" defaultValue={activity?.source} />
        </div>
        <div className="admin-review-actions">
          <Link className="admin-button" to="/organiser">Cancel</Link>
          <button type="submit" className="admin-button organiser-save">Save Activity</button>
        </div>
      </form>
    </>
  );
}
