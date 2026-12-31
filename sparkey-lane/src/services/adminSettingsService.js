
import { API_ORIGIN } from "./apiConfig";

const API_URL = `${API_ORIGIN}/api/admin/settings`;

export const getAdminSettings = async () => {
  const response = await fetch(API_URL, {
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch settings.");
  }

  return result.data;
};

export const updateAdminSettings = async (settingsData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settingsData),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update settings.");
  }

  return result.data;
};
