
import { useEffect, useState } from "react";
import {
  RefreshCw,
  MessageSquare,
  User,
  Phone,
} from "lucide-react";

import {
  getAdminEnquiries,
  updateEnquiryStatus,
} from "../../services/adminEnquiryService";

const STATUS_OPTIONS = ["new", "read", "replied", "closed"];

const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Initial enquiry loading
  useEffect(() => {
    let isMounted = true;

    getAdminEnquiries()
      .then((data) => {
        if (isMounted) {
          setEnquiries(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || "Failed to load enquiries.");
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Refresh enquiries
  const loadEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminEnquiries();
      setEnquiries(data);
    } catch (err) {
      setError(err.message || "Failed to load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  // Update enquiry status
  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);
      setError("");

      const updatedEnquiry = await updateEnquiryStatus(id, status);

      setEnquiries((current) =>
        current.map((enquiry) =>
          enquiry._id === id
            ? { ...enquiry, status: updatedEnquiry.status }
            : enquiry
        )
      );
    } catch (err) {
      setError(err.message || "Failed to update enquiry status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <p className="py-10 text-center text-gray-500">
        Loading enquiries...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Customer Enquiries
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View and manage customer product enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={loadEnquiries}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-60"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Error message */}
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Total enquiries */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <p className="text-sm text-gray-500">
          Total enquiries
        </p>

        <p className="mt-1 text-2xl font-semibold">
          {enquiries.length}
        </p>
      </div>

      {/* Enquiry list */}
      {enquiries.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white py-12 text-center">
          <MessageSquare
            className="mx-auto text-gray-400"
            size={32}
          />

          <p className="mt-3 font-medium text-gray-700">
            No enquiries yet
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Customer enquiries will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enquiry) => (
            <article
              key={enquiry._id}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              {/* Customer information */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-gray-900">
                    <User size={16} />
                    {enquiry.customerName}
                  </div>

                  {enquiry.contactNumber && (
                    <p className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone size={15} />
                      {enquiry.contactNumber}
                    </p>
                  )}

                  <p className="text-sm text-gray-500">
                    Product:{" "}
                    {enquiry.product?.name || "General enquiry"}
                  </p>

                  <p className="text-xs text-gray-400">
                    {formatDate(enquiry.createdAt)}
                  </p>
                </div>

                {/* Status update */}
                <select
                  value={enquiry.status}
                  disabled={updatingId === enquiry._id}
                  onChange={(event) =>
                    handleStatusChange(
                      enquiry._id,
                      event.target.value
                    )
                  }
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm capitalize disabled:opacity-60"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Customer message */}
              <div className="mt-4 rounded-lg bg-gray-50 p-4">
                <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                  Customer message
                </p>

                <p className="whitespace-pre-wrap text-sm text-gray-700">
                  {enquiry.message}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
