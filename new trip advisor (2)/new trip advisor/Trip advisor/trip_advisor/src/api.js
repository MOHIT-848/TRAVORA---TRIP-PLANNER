
const API_BASE_URL = "http://localhost:8080";

// Get JWT token from Local Storage
export function getToken() {
  return localStorage.getItem("travoraToken");
}

// Common API request function
async function apiRequest(endpoint, options = {}) {
  const token = getToken();

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const responseText = await response.text();

  let data = null;

  try {
    data = responseText ? JSON.parse(responseText) : null;
  } catch {
    data = responseText;
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error("Session expired or access denied. Please log in again.");
    }

    throw new Error(
      data?.message || data?.error || `Request failed: ${response.status}`
    );
  }

  return data;
}

// Check backend connection
export async function checkBackend() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  return response.json();
}

// Get logged-in user's trips
export async function getMyTrips() {
  return apiRequest("/api/trips");
}

// Get one trip
export async function getTrip(id) {
  return apiRequest(`/api/trips/${id}`);
}

// Create a trip
export async function createTrip(trip) {
  return apiRequest("/api/trips", {
    method: "POST",
    body: JSON.stringify(trip),
  });
}

// Update a trip
export async function updateTrip(id, trip) {
  return apiRequest(`/api/trips/${id}`, {
    method: "PUT",
    body: JSON.stringify(trip),
  });
}

// Delete a trip
export async function deleteTrip(id) {
  return apiRequest(`/api/trips/${id}`, {
    method: "DELETE",
  });
}

export default API_BASE_URL;
