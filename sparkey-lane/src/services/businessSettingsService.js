
import { API_ORIGIN } from "./apiConfig";

const API_URL = `${API_ORIGIN}/api/settings`;

export const getBusinessSettings = async () => {
  const response = await fetch(API_URL);

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Failed to fetch business settings."
    );
  }

  return result.data;
};
