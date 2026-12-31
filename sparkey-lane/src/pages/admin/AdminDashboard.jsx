
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Store,
  ArrowRight,
  RefreshCw,
  Users,
} from "lucide-react";

import AdminProducts from "./AdminProducts";
import { useAdminAuth } from "../../context/useAdminAuth";
import AdminCategories from "./AdminCategories";
import AdminEnquiries from "./AdminEnquiries";
import AdminSettings from "./AdminSettings";

import { getAdminProducts } from "../../services/adminProductService";
import { getAdminCategories } from "../../services/adminCategoryService";
import { getAdminEnquiries } from "../../services/adminEnquiryService";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: Tags },
  { id: "enquiries", label: "Enquiries", icon: MessageSquare },
  { id: "settings", label: "Settings", icon: Settings },
];

const overviewCards = [
  {
    id: "products",
    title: "Products",
    description: "Add, edit and manage your store products.",
    icon: Package,
  },
  {
    id: "categories",
    title: "Categories",
    description: "Organise products into store categories.",
    icon: Tags,
  },
  {
    id: "enquiries",
    title: "Customer Enquiries",
    description: "View and manage customer messages.",
    icon: MessageSquare,
  },
];

const fetchDashboardData = async () => {
  const [products, categories, enquiries] = await Promise.all([
    getAdminProducts(),
    getAdminCategories(),
    getAdminEnquiries(),
  ]);

  return { products, categories, enquiries };
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function AdminDashboard() {
  const { admin, logout } = useAdminAuth();

  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  const [dashboardData, setDashboardData] = useState({
    products: [],
    categories: [],
    enquiries: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetchDashboardData()
      .then((data) => {
        if (isMounted) {
          setDashboardData(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || "Failed to load dashboard data.");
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

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchDashboardData();
      setDashboardData(data);
    } catch (err) {
      setError(err.message || "Failed to refresh dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const activeItem = navigation.find(
    (item) => item.id === activeSection
  );

  const ActiveIcon = activeItem?.icon;

  const { products, categories, enquiries } = dashboardData;

  const activeProducts = products.filter(
    (product) => product.isActive
  );

  const inactiveProducts = products.filter(
    (product) => !product.isActive
  );

  const activeCategories = categories.filter(
    (category) => category.isActive
  );

  const newEnquiries = enquiries.filter(
    (enquiry) => enquiry.status === "new"
  );

  const recentEnquiries = enquiries.slice(0, 5);

  const statistics = [
    {
      title: "Total Products",
      value: products.length,
      description: `${activeProducts.length} active products`,
      icon: Package,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Categories",
      value: categories.length,
      description: `${activeCategories.length} active categories`,
      icon: Tags,
      color: "bg-purple-50 text-purple-700",
    },
    {
      title: "Total Enquiries",
      value: enquiries.length,
      description: "All customer messages",
      icon: Users,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "New Enquiries",
      value: newEnquiries.length,
      description: "Waiting for your attention",
      icon: MessageSquare,
      color: "bg-orange-50 text-orange-700",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f3] text-gray-800">

      {/* Mobile header */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 lg:hidden">
        <div className="flex items-center gap-2">
        <Store size={28} className="h-7 w-7 shrink-0" />
          <span className="font-semibold text-[#684c43]">
            SparkeyLane
          </span>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-gray-100"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className="flex min-h-screen">

<aside
  className={`fixed inset-y-0 left-0 z-40 flex h-screen shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
    desktopSidebarOpen ? "w-64" : "w-20"
  } ${
    sidebarOpen
      ? "translate-x-0"
      : "-translate-x-full lg:translate-x-0"
  }`}
>
  {/* Sidebar header */}
  <div
    className={`relative flex h-20 shrink-0 items-center border-b border-gray-200 ${
      desktopSidebarOpen
        ? "justify-between px-4"
        : "justify-center px-2"
    }`}
  >
    {desktopSidebarOpen ? (
      <>
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center">
            <Store
              size={27}
              className="h-7 w-7 shrink-0 text-[#684c43]"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-bold text-[#684c43]">
              SparkeyLane
            </h1>
            <p className="text-xs text-gray-500">
              Admin Panel
            </p>
          </div>
        </div>

        <button
          onClick={() => setDesktopSidebarOpen(false)}
          className="hidden shrink-0 rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:block"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <Menu size={20} />
        </button>
      </>
    ) : (
      <div className="flex w-full items-center justify-between">
        <Store
          size={27}
          className="h-7 w-7 shrink-0 text-[#684c43]"
        />

        <button
          onClick={() => setDesktopSidebarOpen(true)}
          className="hidden shrink-0 rounded-lg p-1 text-gray-600 hover:bg-gray-100 lg:block"
          aria-label="Expand sidebar"
          title="Expand sidebar"
        >
          <Menu size={18} />
        </button>
      </div>
    )}
  </div>

  {/* Navigation */}
  <nav className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-6">
    {desktopSidebarOpen && (
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Main Menu
      </p>
    )}

    {navigation.map((item) => {
      const Icon = item.icon;
      const isActive = activeSection === item.id;

      return (
        <button
          key={item.id}
          onClick={() => {
            setActiveSection(item.id);
            setSidebarOpen(false);
          }}
          title={desktopSidebarOpen ? undefined : item.label}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
            desktopSidebarOpen ? "justify-start" : "justify-center"
          } ${
            isActive
              ? "bg-[#684c43] text-white"
              : "text-gray-600 hover:bg-[#f5efeb] hover:text-[#684c43]"
          }`}
        >
          <Icon size={19} className="shrink-0" />
          {desktopSidebarOpen && item.label}
        </button>
      );
    })}
  </nav>

  {/* Sidebar footer */}
  <div className="shrink-0 border-t border-gray-200 p-3">
    {desktopSidebarOpen && (
      <div className="mb-4 px-3">
        <p className="text-xs text-gray-400">Logged in as</p>
        <p className="mt-1 truncate text-sm font-semibold text-gray-700">
          {admin?.username}
        </p>
      </div>
    )}

    <button
      onClick={handleLogout}
      title={desktopSidebarOpen ? undefined : "Logout"}
      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 ${
        desktopSidebarOpen ? "justify-start" : "justify-center"
      }`}
    >
      <LogOut size={19} className="shrink-0" />
      {desktopSidebarOpen && "Logout"}
    </button>
  </div>
</aside>



        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <button
            className="fixed inset-0 z-30 bg-black/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        )}

        {/* Main content */}
        <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-7xl">

            {/* Page header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">
                  Admin Panel / {activeItem?.label}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#684c43] sm:text-3xl">
                  {activeSection === "overview"
                    ? "Dashboard Overview"
                    : activeItem?.label}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Welcome back, {admin?.username}. Manage your store from here.
                </p>
              </div>

              {activeSection === "overview" && (
                <button
                  onClick={handleRefresh}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#684c43] px-4 py-2.5 text-sm font-medium text-[#684c43] transition hover:bg-[#f5efeb] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={loading ? "animate-spin" : ""}
                  />
                  Refresh
                </button>
              )}
            </div>

            {/* Overview */}
            {activeSection === "overview" ? (
              <>
                {/* Welcome banner */}
                <div className="mb-8 rounded-2xl bg-[#684c43] p-6 text-white sm:p-8">
                  <p className="text-sm text-white/75">
                    Welcome to your admin workspace
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">
                    Manage your store with ease.
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
                    Monitor your products, categories and customer enquiries
                    from one place.
                  </p>
                </div>

                {error && (
                  <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Statistics */}
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Store Statistics
                </h3>

                <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {statistics.map((stat) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        key={stat.title}
                        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-500">
                              {stat.title}
                            </p>

                            <p className="mt-2 text-3xl font-bold text-[#684c43]">
                              {loading ? "..." : stat.value}
                            </p>
                          </div>

                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
                          >
                            <Icon size={23} />
                          </div>
                        </div>

                        <p className="mt-3 text-xs text-gray-500">
                          {loading
                            ? "Loading data..."
                            : stat.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Product status */}
                <div className="mb-8 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                      Active Products
                    </p>

                    <p className="mt-2 text-2xl font-bold text-green-700">
                      {loading ? "..." : activeProducts.length}
                    </p>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">
                      Inactive Products
                    </p>

                    <p className="mt-2 text-2xl font-bold text-gray-600">
                      {loading ? "..." : inactiveProducts.length}
                    </p>
                  </div>
                </div>

                {/* Recent enquiries */}
                <div className="mb-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-5">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        Recent Customer Enquiries
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Latest customer messages received
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveSection("enquiries")}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#684c43] hover:underline"
                    >
                      View all
                      <ArrowRight size={16} />
                    </button>
                  </div>

                  {loading ? (
                    <p className="p-6 text-sm text-gray-500">
                      Loading enquiries...
                    </p>
                  ) : recentEnquiries.length === 0 ? (
                    <p className="p-6 text-sm text-gray-500">
                      No customer enquiries yet.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[600px] text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                          <tr>
                            <th className="px-5 py-3 font-medium">
                              Customer
                            </th>
                            <th className="px-5 py-3 font-medium">
                              Message
                            </th>
                            <th className="px-5 py-3 font-medium">
                              Date
                            </th>
                            <th className="px-5 py-3 font-medium">
                              Status
                            </th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                          {recentEnquiries.map((enquiry) => (
                            <tr key={enquiry._id}>
                              <td className="px-5 py-4 font-medium text-gray-800">
                                {enquiry.customerName}
                              </td>

                              <td className="max-w-xs truncate px-5 py-4 text-gray-600">
                                {enquiry.message}
                              </td>

                              <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                                {formatDate(enquiry.createdAt)}
                              </td>

                              <td className="px-5 py-4">
                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                                  {enquiry.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Store management */}
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Store Management
                </h3>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {overviewCards.map((card) => {
                    const Icon = card.icon;

                    return (
                      <button
                        key={card.id}
                        onClick={() => setActiveSection(card.id)}
                        className="group rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5efeb] text-[#684c43]">
                          <Icon size={23} />
                        </div>

                        <h4 className="mt-5 font-semibold text-gray-800">
                          {card.title}
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {card.description}
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#684c43]">
                          Open section
                          <ArrowRight size={16} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : activeSection === "products" ? (
              <AdminProducts />
            ) : activeSection === "categories" ? (
              <AdminCategories />
            ) : activeSection === "enquiries" ? (
              <AdminEnquiries />
            ) : activeSection === "settings" ? (
              <AdminSettings />
            ) : (
              <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5efeb] text-[#684c43]">
                  {ActiveIcon && <ActiveIcon size={23} />}
                </div>

                <h3 className="mt-5 text-xl font-semibold">
                  {activeItem?.label} Management
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  This section will be connected to your backend in the next
                  development step.
                </p>

                <button
                  onClick={() => setActiveSection("overview")}
                  className="mt-6 rounded-lg bg-[#684c43] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#513a33]"
                >
                  Back to Overview
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
