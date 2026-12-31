import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Package,
  ImageOff,
  Plus,
  X,
  Upload,
  Ban,
  Pencil,
} from "lucide-react";

import {
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  updateAdminProductStatus,
} from "../../services/adminProductService";

const API_CATEGORIES = `${API_ORIGIN}/api/categories`;
import { API_ORIGIN } from "../../services/apiConfig";


function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    customizable: false,
    image: null,
  });

  const [imagePreview, setImagePreview] = useState("");

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const data = await getAdminProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load products and categories
  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const [productData, categoryResponse] = await Promise.all([
          getAdminProducts(),
          fetch(API_CATEGORIES),
        ]);

        const categoryResult = await categoryResponse.json();

        if (!categoryResponse.ok || !categoryResult.success) {
          throw new Error(
            categoryResult.message || "Failed to load categories.",
          );
        }

        if (!ignore) {
          setProducts(productData);
          setCategories(categoryResult.data);
          setFormData((previous) => ({
            ...previous,
            category: categoryResult.data[0]?.name || "",
          }));
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to load admin data.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  const activeCount = products.filter((product) => product.isActive).length;

  const inactiveCount = products.length - activeCount;

  // Handle form inputs
  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Open form with existing product details
  // Open form with existing product details
  const handleEditProduct = (product) => {
    setEditingProductId(product.id);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      description: product.description || "",
      customizable: Boolean(product.customizable),
      image: null,
    });

    setImagePreview(product.image || "");
    setFormError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  // Deactivate product
  // Activate or deactivate a product
  const handleProductStatusChange = async (product, isActive) => {
    const action = isActive ? "activate" : "deactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${product.name}"?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccessMessage("");

      const result = await updateAdminProductStatus(product.id, isActive);

      setSuccessMessage(result.message || `Product ${action}d successfully.`);

      await fetchProducts();
    } catch (err) {
      setError(err.message || `Failed to ${action} product.`);
    }
  };

  // Handle image selection
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFormError("Please select a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setFormError("");

    setFormData((previous) => ({
      ...previous,
      image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
  };

  // Reset form
  const resetForm = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setFormData({
      name: "",
      category: categories[0]?.name || "",
      description: "",
      customizable: false,
      image: null,
    });

    setImagePreview("");
    setEditingProductId(null);
    setFormError("");
  };

  // Close form
  const handleCloseForm = () => {
    if (saving) return;

    resetForm();
    setShowForm(false);
  };

  // Add or update product
  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError("");
    setSuccessMessage("");

    if (!formData.name.trim()) {
      setFormError("Product name is required.");
      return;
    }

    if (!formData.category) {
      setFormError("Please select a category.");
      return;
    }

    if (!editingProductId && !formData.image) {
      setFormError("Please select a product image.");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
      };

      if (editingProductId) {
        await updateAdminProduct(editingProductId, productData);
        setSuccessMessage("Product updated successfully.");
      } else {
        await createAdminProduct(productData);
        setSuccessMessage("Product created successfully.");
      }

      resetForm();
      setShowForm(false);

      await fetchProducts();
    } catch (err) {
      setFormError(err.message || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      {/* Summary cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Products</p>
          <h3 className="mt-2 text-2xl font-bold text-[#684c43]">
            {loading ? "—" : products.length}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Active Products</p>
          <h3 className="mt-2 text-2xl font-bold text-green-700">
            {loading ? "—" : activeCount}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Inactive Products</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-500">
            {loading ? "—" : inactiveCount}
          </h3>
        </div>
      </div>

      {/* Product list header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">All Products</h3>
          <p className="mt-1 text-sm text-gray-500">
            Manage your store inventory.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchProducts}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={() => {
              resetForm();
              setSuccessMessage("");
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-[#684c43] px-4 py-2 text-sm font-medium text-white hover:bg-[#513a33]"
          >
            <Plus size={17} />
            Add Product
          </button>
        </div>
      </div>

      {/* Success message */}
      {successMessage && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      {/* Add / Edit product form */}
      {showForm && (
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">
              {editingProductId ? "Edit Product" : "Add New Product"}
            </h3>

            <button
              type="button"
              onClick={handleCloseForm}
              disabled={saving}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                maxLength={150}
                required
                placeholder="Enter product name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category._id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>

              {categories.length === 0 && (
                <p className="mt-2 text-xs text-red-500">
                  No active categories available.
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                maxLength={2000}
                placeholder="Describe your product..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Image {editingProductId ? "(Optional)" : "*"}
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-6 text-center hover:border-[#684c43]">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Product preview"
                    className="mb-3 h-40 w-40 rounded-lg object-cover"
                  />
                ) : (
                  <Upload size={30} className="mb-3 text-gray-400" />
                )}

                <span className="text-sm font-medium text-gray-700">
                  {formData.image
                    ? "Choose another image"
                    : editingProductId
                      ? "Choose replacement image"
                      : "Choose product image"}
                </span>

                <span className="mt-1 text-xs text-gray-500">
                  JPG, PNG or WebP · Maximum 5 MB
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <label className="flex items-center gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name="customizable"
                checked={formData.customizable}
                onChange={handleInputChange}
                className="h-4 w-4 accent-[#684c43]"
              />
              This product is customizable
            </label>

            {formError && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={handleCloseForm}
                disabled={saving}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || categories.length === 0}
                className="flex items-center gap-2 rounded-lg bg-[#684c43] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#513a33] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving && <RefreshCw size={16} className="animate-spin" />}

                {saving
                  ? "Saving..."
                  : editingProductId
                    ? "Update Product"
                    : "Save Product"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <RefreshCw
            size={25}
            className="mx-auto animate-spin text-[#684c43]"
          />
          <p className="mt-3 text-sm text-gray-500">Loading products...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-white p-6">
          <p className="text-sm text-red-600">{error}</p>

          <button
            onClick={fetchProducts}
            className="mt-4 rounded-lg bg-[#684c43] px-4 py-2 text-sm text-white hover:bg-[#513a33]"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && products.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <Package size={35} className="mx-auto text-gray-400" />
          <p className="mt-3 font-medium text-gray-700">No products found.</p>
        </div>
      )}

      {/* Products table */}
      {!loading && !error && products.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Customizable</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    {/* Product */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg border border-gray-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                            <ImageOff size={20} className="text-gray-400" />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-800">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {product.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4 text-gray-600">
                      {product.category}
                    </td>

                    {/* Customizable */}
                    <td className="px-5 py-4 text-gray-600">
                      {product.customizable ? "Yes" : "No"}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          product.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* Actions */}
                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditProduct(product)}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        {product.isActive ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleProductStatusChange(product, false)
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                          >
                            <Ban size={16} />
                            Deactivate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              handleProductStatusChange(product, true)
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                          >
                            <RefreshCw size={15} />
                            Activate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-5 py-3 text-xs text-gray-500">
            Showing {products.length} products
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
