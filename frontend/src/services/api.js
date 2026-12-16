function getCsrfToken() {
  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    const [key, value] = cookie.trim().split("=");
    if (key === "csrftoken") {
      return decodeURIComponent(value);
    }
  }
  return null;
}

export async function apiRequest(endpoint, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const csrfToken = getCsrfToken("csrftoken");
    if (csrfToken) {
      headers["X-CSRFToken"] = csrfToken;
    }
  }

  const response = await fetch(endpoint, {
    credentials: "include",
    ...options,
    method,
    headers,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.detail || Object.values(data).flat().join(" ") || `API Error: ${response.status}`;
    throw new Error(message);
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