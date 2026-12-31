
import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Tags,
  Plus,
  X,
  Pencil,
  Ban,
} from "lucide-react";

import {
  getAdminCategories,
  createAdminCategory,
  updateAdminCategory,
  updateAdminCategoryStatus,
} from "../../services/adminCategoryService";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });
  const generateSlug = (name) => {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

  const fetchCategories = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const data = await getAdminCategories();
      setCategories(data);
    } catch (err) {
      setError(err.message || "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    const loadCategories = async () => {
      try {
        const data = await getAdminCategories();

        if (!ignore) {
          setCategories(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to load categories.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  const activeCount = categories.filter(
    (category) => category.isActive,
  ).length;

  const inactiveCount = categories.length - activeCount;

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      slug: "",
      description: "",
    });

    setEditingCategoryId(null);
  };

  const handleAddCategory = () => {
    resetForm();
    setError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategoryId(category._id);

    setFormData({
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
    });

    setError("");
    setSuccessMessage("");
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccessMessage("");

    if (!formData.name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      setSaving(true);

      const categoryData = {
  name: formData.name.trim(),
  slug: formData.slug.trim() || generateSlug(formData.name),
  description: formData.description.trim(),
};

      if (editingCategoryId) {
        await updateAdminCategory(
          editingCategoryId,
          categoryData,
        );

        setSuccessMessage("Category updated successfully.");
      } else {
        await createAdminCategory(categoryData);

        setSuccessMessage("Category created successfully.");
      }

      resetForm();
      setShowForm(false);

      await fetchCategories();
    } catch (err) {
      setError(err.message || "Failed to save category.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (category, isActive) => {
    const action = isActive ? "activate" : "deactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${category.name}"?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccessMessage("");

      const result = await updateAdminCategoryStatus(
        category._id,
        isActive,
      );

      setSuccessMessage(
        result.message || `Category ${action}d successfully.`,
      );

      await fetchCategories();
    } catch (err) {
      setError(err.message || `Failed to ${action} category.`);
    }
  };

  return (
    <div>
      {/* Summary cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Categories</p>
          <h3 className="mt-2 text-2xl font-bold text-[#684c43]">
            {loading ? "—" : categories.length}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Active Categories</p>
          <h3 className="mt-2 text-2xl font-bold text-green-700">
            {loading ? "—" : activeCount}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Inactive Categories</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-500">
            {loading ? "—" : inactiveCount}
          </h3>
        </div>
      </div>

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            All Categories
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Organise and manage your product categories.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddCategory}
          className="flex items-center gap-2 rounded-lg bg-[#684c43] px-4 py-2 text-sm font-medium text-white hover:bg-[#513a33]"
        >
          <Plus size={17} />
          Add Category
        </button>
      </div>

      {/* Messages */}
      {successMessage && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Add / Edit form */}
      {showForm && (
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">
              {editingCategoryId ? "Edit Category" : "Add New Category"}
            </h3>

            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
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
                Category Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                maxLength={100}
                required
                placeholder="Example: Necklaces"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                URL Slug (Optional)
              </label>

              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="Example: necklaces"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              />

              <p className="mt-1 text-xs text-gray-500">
                Use lowercase letters, numbers and hyphens.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                maxLength={500}
                placeholder="Describe this category..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#684c43]"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                disabled={saving}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-[#684c43] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#513a33] disabled:opacity-60"
              >
                {saving && (
                  <RefreshCw size={16} className="animate-spin" />
                )}

                {saving
                  ? "Saving..."
                  : editingCategoryId
                    ? "Update Category"
                    : "Save Category"}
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
          <p className="mt-3 text-sm text-gray-500">
            Loading categories...
          </p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && categories.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <Tags size={35} className="mx-auto text-gray-400" />
          <p className="mt-3 font-medium text-gray-700">
            No categories found.
          </p>
        </div>
      )}

      {/* Categories table */}
      {!loading && categories.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Slug</th>
                  <th className="px-5 py-4 font-medium">Description</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {categories.map((category) => (
                  <tr key={category._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {category.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {category.slug}
                    </td>

                    <td className="max-w-xs px-5 py-4 text-gray-600">
                      {category.description || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          category.isActive
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditCategory(category)}
                          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        {category.isActive ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(category, false)
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                          >
                            <Ban size={15} />
                            Deactivate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(category, true)
                            }
                            className="rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-50"
                          >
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
            Showing {categories.length} categories
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
