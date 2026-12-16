export async function apiRequest(endpoint) {
  const response = await fetch(endpoint);

  if (!response.ok) {
    const error = new Error(`API Error: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}