
import { API_ORIGIN } from "./apiConfig";

const API_BASE_URL = `${API_ORIGIN}/api/admin/products`;

// Handle API responses consistently.
const handleResponse = async (response) => {
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result;
};

// Convert backend product fields for frontend use.
const formatProduct = (product) => ({
  ...product,
  id: product._id,
  image: product.imageUrl,
  collection: product.collectionSlug,
});

// GET all products, including inactive products.
export const getAdminProducts = async () => {
  const response = await fetch(API_BASE_URL, {
    method: "GET",
    credentials: "include",
  });

  const result = await handleResponse(response);

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid products response from server.");
  }

  return result.data.map(formatProduct);
};

// POST create a new product.
export const createAdminProduct = async (productData) => {
  const formData = new FormData();

  formData.append("name", productData.name);
  formData.append("category", productData.category);
  formData.append("description", productData.description || "");
  formData.append("customizable", String(productData.customizable));
  formData.append("image", productData.image);

  const response = await fetch(API_BASE_URL, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const result = await handleResponse(response);

  return formatProduct(result.data);
};

// PUT update an existing product.
export const updateAdminProduct = async (id, productData) => {
  const formData = new FormData();

  if (productData.name !== undefined) {
    formData.append("name", productData.name);
  }

  if (productData.category !== undefined) {
    formData.append("category", productData.category);
  }

  if (productData.description !== undefined) {
    formData.append("description", productData.description);
  }

  if (productData.customizable !== undefined) {
    formData.append(
      "customizable",
      String(productData.customizable)
    );
  }

  if (productData.image) {
    formData.append("image", productData.image);
  }

  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    credentials: "include",
    body: formData,
  });

  const result = await handleResponse(response);

  return formatProduct(result.data);
};

// DELETE means deactivate, not permanently remove.
export const deactivateAdminProduct = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const result = await handleResponse(response);

  return result.data;
};
export const updateAdminProductStatus = async (id, isActive) => {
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
