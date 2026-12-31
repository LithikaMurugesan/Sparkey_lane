
import { API_ORIGIN } from "./apiConfig";

const API_BASE_URL = `${API_ORIGIN}/api/auth`;

// Admin login
export const loginAdmin = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Admin login failed.");
  }

  return result.data;
};

// Check whether the admin session is still valid
export const getCurrentAdmin = async () => {
  const response = await fetch(`${API_BASE_URL}/me`, {
    method: "GET",
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Admin session is invalid.");
  }

  return result.data;
};

// Admin logout
export const logoutAdmin = async () => {
  const response = await fetch(`${API_BASE_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Admin logout failed.");
  }

  return result;
};
