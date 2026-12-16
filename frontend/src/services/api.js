export async function apiRequest(endpoint, options = {}) {
  const headers = new Headers(options.headers);
  if (!["GET", "HEAD", "OPTIONS"].includes((options.method ?? "GET").toUpperCase())) {
    const token = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/)?.[1];
    if (token) headers.set("X-CSRFToken", decodeURIComponent(token));
  }
  const response = await fetch(endpoint, {
    ...options,
    mode: "same-origin",
    headers,
  });

  if (!response.ok) {
    const error = new Error(`API Error: ${response.status}`);
    error.status = response.status;
    error.data = await response.json().catch(() => null);
    throw error;
  }

  return response.json();
}
