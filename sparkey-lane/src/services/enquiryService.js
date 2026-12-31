
import { API_ORIGIN } from "./apiConfig";

const API_URL = `${API_ORIGIN}/api/enquiries`;

export const submitEnquiry = async (enquiryData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(enquiryData),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to submit enquiry.");
  }

  return result.data;
};
