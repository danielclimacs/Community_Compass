import { apiRequest } from "./api.js";

// /me/ sets csrftoken even for guests.
// Login and registration establish a Django session and return the same user object as /me/.
function readUser(data) {
  if (!data?.id) throw new Error("Missing session user");
  return data;
}

export async function getCurrentUser(signal) {
  try {
    const data = await apiRequest("/api/auth/me/", { signal, cache: "no-store" });
    return data === null ? null : readUser(data);
  } catch (error) {
    if (error.status === 401 || error.status === 403) return null;
    throw error;
  }
}

function post(path, data) {
  return apiRequest(`/api/auth/${path}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function login({ email, password, remember }) {
  return readUser(await post("login", { email, password, remember }));
}

export async function register({ fullName, email, password }) {
  const [first_name, ...rest] = fullName.trim().split(/\s+/);
  return readUser(await post("register", {
    username: email,
    email,
    first_name,
    last_name: rest.join(" "),
    password,
  }));
}

export function logout() {
  return post("logout", {});
}
