
import { API_ORIGIN } from "./apiConfig";

const API_URL = `${API_ORIGIN}/api/admin/enquiries`;

export const getAdminEnquiries = async () => {
  const response = await fetch(API_URL, {
    credentials: "include",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch enquiries.");
  }

  return result.data;
};

export const updateEnquiryStatus = async (id, status) => {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update enquiry status.");
  }

  return result.data;
};
