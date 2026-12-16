export async function apiRequest(endpoint, options) {
  const response = await fetch(endpoint, options);

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(`API Error: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
}

// public + filtered discovery
export function fetchActivities(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined && value !== false) {
      params.set(key, String(value));
    }
  });
  const query = params.toString();
  return apiRequest(`/api/activities/${query ? `?${query}` : ""}`);
}

export function fetchActivity(id) {
  return apiRequest(`/api/activities/${id}/`);
}

// organiser CRUD
export function createActivity(payload) {
  return apiRequest("/api/activities/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateActivity(id, payload) {
  return apiRequest(`/api/activities/${id}/`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deleteActivity(id) {
  return apiRequest(`/api/activities/${id}/`, {
    method: "DELETE",
  });
}