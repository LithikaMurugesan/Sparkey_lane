
import { API_ORIGIN } from "./apiConfig";

const API_BASE_URL = `${API_ORIGIN}/api/admin/categories`;

const handleResponse = async (response) => {
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
};

// Get all categories (active and inactive)
export const getAdminCategories = async () => {
  const response = await fetch(API_BASE_URL, {
    method: "GET",
    credentials: "include",
  });

  const result = await handleResponse(response);

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid categories response from server.");
  }

  return result.data;
};

// Create category
export const createAdminCategory = async (categoryData) => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(categoryData),
  });

  const result = await handleResponse(response);
  return result.data;
};

// Update category
export const updateAdminCategory = async (id, categoryData) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(categoryData),
  });

  const result = await handleResponse(response);
  return result.data;
};

// Activate or deactivate category
export const updateAdminCategoryStatus = async (id, isActive) => {
  const response = await fetch(`${API_BASE_URL}/${id}/status`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ isActive }),
  });

  const result = await handleResponse(response);
  return result.data;
};
