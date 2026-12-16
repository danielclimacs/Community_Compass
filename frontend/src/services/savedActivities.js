import { apiRequest } from "./api.js";

// Proposed ActivityViewSet routes. The backend identifies the user from the session.
const activities = "/api/activities";

/**
 * Returns ActivitySerializer records with the original date and nested organiser.
 * @returns {Promise<Array<{
 *   id: number, title: string, description: string, date: string,
 *   location: string, cost: string | null,
 *   organiser: { id: number, name: string, phone_number: string, email: string }
 * }>>}
 */
export function getSavedActivities() {
  return apiRequest(`${activities}/saved/`, { credentials: "include" });
}

function updateSavedActivity(activityId, method) {
  if (!Number.isSafeInteger(activityId) || activityId <= 0) {
    throw new TypeError("Expected a positive integer activity ID");
  }

  return apiRequest(`${activities}/${activityId}/save/`, {
    method,
    credentials: "include",
  });
}

export function saveActivity(activityId) {
  return updateSavedActivity(activityId, "POST");
}

export function removeSavedActivity(activityId) {
  return updateSavedActivity(activityId, "DELETE");
}
