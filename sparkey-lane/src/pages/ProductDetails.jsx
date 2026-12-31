
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  MessageSquare,
  X,
} from "lucide-react";

import { getProductById } from "../services/productService";
import { submitEnquiry } from "../services/enquiryService";
import { useBusinessSettings } from "../context/useBusinessSettings";

function ProductDetails() {
  const { id } = useParams();
  const { settings } = useBusinessSettings();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    contactNumber: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const getWhatsAppUrl = (currentProduct) => {
    const message = [
      "Hi SparkeyLane!",
      `I'm interested in: ${currentProduct.name}.`,
      "Could you please share the price and availability?",
    ].join(" ");

    return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        setError(error.message || "Unable to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleEnquirySubmit = async (event) => {
    event.preventDefault();

    setEnquiryError("");
    setSuccessMessage("");

    if (!formData.customerName.trim()) {
      setEnquiryError("Please enter your name.");
      return;
    }

    if (!formData.message.trim()) {
      setEnquiryError("Please enter your message.");
      return;
    }

    try {
      setSubmitting(true);

      await submitEnquiry({
        customerName: formData.customerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        message: formData.message.trim(),
        product: product.id,
      });

      setSuccessMessage("Your enquiry has been submitted successfully!");

      setFormData({
        customerName: "",
        contactNumber: "",
        message: "",
      });
    } catch (error) {
      setEnquiryError(
        error.message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-brand-black text-brand-muted">
        Loading product...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-black px-6 text-center text-brand-white">
        <h1 className="font-heading text-3xl text-brand-gold">
          Product not found
        </h1>

        <p className="mt-3 text-brand-muted">
          {error ||
            "This product may have been removed or the link may be incorrect."}
        </p>

        <Link
          to="/#products"
          className="mt-6 border border-brand-gold px-5 py-3 text-brand-gold transition hover:bg-brand-gold hover:text-brand-black"
        >
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-brand-black px-5 py-10 text-brand-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to={`/collections/${product.collection}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-brand-muted transition hover:text-brand-gold"
        >
          <ArrowLeft size={18} />
          Back to {product.category}
        </Link>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div className="overflow-hidden border border-brand-gold/20 bg-brand-dark">
            <img
              src={product.image}
              alt={product.name}
              className="h-[360px] w-full object-contain p-4 sm:h-[480px] md:h-[560px]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-gold">
              {product.category}
            </p>

            <h1 className="mt-3 font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 max-w-lg leading-7 text-brand-muted">
              {product.description}
            </p>

            {product.customizable && (
              <div className="mt-5 border-l-2 border-brand-gold pl-4">
                <p className="text-sm font-medium text-brand-gold">
                  Customisation may be available
                </p>
                <p className="mt-2 text-sm leading-6 text-brand-muted">
                  Contact us to discuss your preferred colours or design.
                </p>
              </div>
            )}

            <p className="mt-8 text-sm leading-6 text-brand-muted">
              Interested in this design? Contact SparkeyLane to confirm the
              current price, availability, and delivery details.
            </p>

            <a
              href={getWhatsAppUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-green-600 px-6 py-4 font-medium text-white transition hover:bg-green-700 sm:w-fit"
            >
              Enquire on WhatsApp
              <ArrowUpRight size={19} />
            </a>

            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-3 rounded-full border border-brand-gold px-6 py-4 font-medium text-brand-gold transition hover:bg-brand-gold hover:text-brand-black sm:w-fit"
            >
              Enquire on Instagram
              <ArrowUpRight size={19} />
            </a>

            <button
              type="button"
              onClick={() => {
                setShowEnquiryForm((previous) => !previous);
                setEnquiryError("");
                setSuccessMessage("");
              }}
              className="mt-3 inline-flex w-full items-center justify-center gap-3 rounded-full border border-brand-gold px-6 py-4 font-medium text-brand-gold transition hover:bg-brand-gold hover:text-brand-black sm:w-fit"
            >
              <MessageSquare size={19} />
              {showEnquiryForm ? "Close Enquiry Form" : "Send an Enquiry"}
              {showEnquiryForm ? <X size={19} /> : null}
            </button>

            {showEnquiryForm && (
              <form
                onSubmit={handleEnquirySubmit}
                className="mt-8 space-y-5 rounded-xl border border-brand-gold/30 bg-brand-dark p-5 sm:p-6"
              >
                <div>
                  <h2 className="font-heading text-2xl text-brand-gold">
                    Send an Enquiry
                  </h2>
                  <p className="mt-2 text-sm text-brand-muted">
                    Ask us anything about {product.name}.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-2 block text-sm text-brand-white"
                  >
                    Your Name *
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    maxLength={100}
                    required
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-brand-gold/30 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactNumber"
                    className="mb-2 block text-sm text-brand-white"
                  >
                    WhatsApp / Contact Number
                  </label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    maxLength={20}
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your contact number"
                    className="w-full rounded-lg border border-brand-gold/30 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm text-brand-white"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Write your enquiry here..."
                    className="w-full resize-y rounded-lg border border-brand-gold/30 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-gold"
                  />
                </div>

                {enquiryError && (
                  <p role="alert" className="text-sm text-red-400">
                    {enquiryError}
                  </p>
                )}

                {successMessage && (
                  <p role="status" className="text-sm text-green-400">
                    {successMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-black transition hover:bg-brand-gold/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
