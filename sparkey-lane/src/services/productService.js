
import { API_ORIGIN } from "./apiConfig";

const API_BASE_URL = `${API_ORIGIN}/api`;

export const getProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("Invalid products response from server");
  }

  return result.data.map((product) => ({
    ...product,
    id: product._id,
    image: product.imageUrl,
    collection: product.collectionSlug,
  }));
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Product not found.");
    }

    throw new Error("Failed to fetch product.");
  }

  const result = await response.json();

  if (!result.success || !result.data) {
    throw new Error("Invalid product response from server.");
  }

  const product = result.data;

  return {
    ...product,
    id: product._id,
    image: product.imageUrl,
    collection: product.collectionSlug,
  };
};
