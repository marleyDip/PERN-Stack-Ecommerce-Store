import { Filter, Package, Truck, CheckCircle, X } from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { fetchMyOrders } from "../store/slices/orderSlice";

import { statusArray } from "../data/data";
import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";

const Orders = () => {
  const location = useLocation();

  //const { myOrders } = useSelector((state) => state.order);
  const myOrders = useSelector((state) => state.order?.myOrders ?? []);
  //console.log("ORDERS FROM REDUX:", myOrders);

  const { authUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [statusFilter, setStatusFilter] = useState("All");

  // ===================
  // Fetch User's Orders
  // ===================
  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  // const filterOrders = myOrders.filter(
  //   (order) => statusFilter === "All" || order.order_status === statusFilter
  // );

  // ===============================================
  // Memoize Filtered Orders to Optimize Performance
  // ===============================================
  const filterOrders = useMemo(() => {
    return myOrders.filter(
      (order) => statusFilter === "All" || order.order_status === statusFilter,
    );
  }, [myOrders, statusFilter]);
  // console.log("Filtered Orders:", filterOrders);

  // ==========================================
  // Get Status Icon and Color Helper Functions
  // ==========================================
  const getStatusIcon = (status) => {
    switch (status) {
      case "Processing":
        return (
          <Package className="w-5 h-5 text-amber-600 dark:text-yellow-500" />
        );

      case "Shipped":
        return <Truck className="w-5 h-5 text-blue-600 dark:text-blue-500" />;

      case "Delivered":
        return (
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
        );

      case "Cancelled":
        return <X className="w-5 h-5 text-red-600 dark:text-red-400" />;
      default:
        return (
          <Package className="w-5 h-5 text-amber-600 dark:text-yellow-500" />
        );
    }
  };

  // ================
  // Get Status Color
  // ================
  const getStatusColor = (status) => {
    switch (status) {
      case "Processing":
        return "bg-amber-600/20 text-amber-600 dark:bg-yellow-500/20 dark:text-yellow-400";

      case "Shipped":
        return "bg-blue-600/20 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400";

      case "Delivered":
        return "bg-green-600/20 text-green-600 dark:bg-green-500/20 dark:text-green-400";

      case "Cancelled":
        return "bg-red-600/20 text-red-600 dark:bg-red-500/20 dark:text-red-400";

      default:
        return "bg-gray-600/20 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400";
    }
  };

  // =============================
  // Redirect if not Authenticated
  // =============================
  const navigateTo = useNavigate();
  //if (!authUser) return navigateTo("/products");
  useEffect(() => {
    if (!authUser) {
      navigateTo("/products");
    }
  }, [authUser, navigateTo]);

  // =============
  // SEO & OG tags
  // =============
  const seo = buildSEO({
    type: "orders",
  });

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet key={location.pathname} {...seo} />

      {/* Order Content */}
      <div className="min-h-screen py-20">
        <div className="max-w-7xl container mx-auto px-4 py-8 md:py-16">
          {/* ===== Header ===== */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              My Orders
            </h1>

            <p className="text-muted-foreground">
              Track and manage your order history.
            </p>
          </div>

          {/* ===== Status Filter ===== */}
          <div className="glass-card p-4 mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Header */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" />
                <span className="text-base md:text-lg font-medium">
                  Filter by status:
                </span>
              </div>

              {/* Status */}
              <div className="flex flex-wrap gap-2">
                {statusArray.map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-medium hover:translate-x-0.5 transition-all duration-200 capitalize ${
                      statusFilter === status
                        ? "gradient-primary text-primary-foreground"
                        : "glass-card hover:glow-on-hover text-foreground"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* <div className="flex items-center space-x-4 flex-wrap">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-primary" />
                <span className="font-medium">Filter by status:</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-1 md:mt-0">
                {statusArray.map((status) => {
                  return (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-medium hover:translate-x-0.5 transition-all duration-200 capitalize ${
                        statusFilter === status
                          ? "gradient-primary text-primary-foreground"
                          : "glass-card hover:glow-on-hover text-foreground"
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div> */}
          </div>

          {/* ===== Order List ===== */}
          {filterOrders.length === 0 ? (
            <div className="text-center glass-panel max-w-md mx-auto">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-2" />
              <h2 className="text-xl font-semibold text-foreground mb-2">
                No Order Found
              </h2>

              <p className="text-muted-foreground">
                {statusFilter === "All"
                  ? "You haven't placed any orders yet."
                  : `No orders with status "${statusFilter}" found.`}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filterOrders.map((order) => {
                return (
                  <div key={order.id} className="glass-card p-6">
                    {/* ===== Order Header & Status, Total Price ===== */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
                      {/* Order Header */}
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          Order #{order.id}
                        </h3>

                        <p className="text-muted-foreground">
                          Placed on{" "}
                          {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>

                      {/* ===== Order Status, Total Price ===== */}
                      <div className="flex items-center justify-between space-x-4">
                        {/* Order Status */}
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(order.order_status)}
                          <span
                            className={`px-3 py-1 rounded text-sm font-medium capitalize ${getStatusColor(
                              order.order_status,
                            )}`}
                          >
                            {order.order_status}
                          </span>
                        </div>

                        {/* Total Price */}
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-2 font-semibold">
                            Total
                          </p>
                          <p className="text-xl font-bold text-primary">
                            {Number(order.total_price).toLocaleString("en-BD", {
                              style: "currency",
                              currency: "BDT",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    {/* <div className="space-y-4">
                      {order?.order_items?.map((item) => {
                        return (
                          <div
                            key={item.product_id}
                            className="flex items-center space-x-4 p-4 rounded-lg bg-secondary/50"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-16 object-cover rounded-lg"
                            />

                            <div className="flex flex-col min-w-0 flex-1">
                              <h4 className="font-medium text-foreground truncate">
                                {item.title}
                              </h4>
                              <p className="text-sm text-muted-foreground font-semibold">
                                Quantity: {item.quantity}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="font-semibold text-foreground">
                                {Number(item.price).toLocaleString("en-BD", {
                                  style: "currency",
                                  currency: "BDT",
                                })}
                              </p>
                            </div>

                            <Link
                              to={`/product/${item.product_id}`}
                              className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm"
                            >
                              Write Review
                            </Link>

                            <button className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm">
                              Reorder
                            </button>
                          </div>
                        );
                      })}
                    </div> */}

                    {/* ===== Order Items ===== */}
                    <div className="space-y-4">
                      {order?.order_items?.map((item) => {
                        return (
                          <div
                            //key={item.product_id}
                            key={`${order.id}-${item.product_id}`}
                            className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-secondary/50"
                          >
                            {/* Product Image */}
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-20 h-20 sm:w-16 sm:h-16 object-cover rounded-lg mx-auto sm:mx-0"
                            />

                            {/* Title & Quantity */}
                            <div className="flex-1 min-w-0 text-center sm:text-left">
                              <h4 className="font-medium text-foreground truncate">
                                {item.title}
                              </h4>
                              <p className="text-sm text-muted-foreground font-semibold">
                                Quantity: {item.quantity}
                              </p>

                              {/* Price */}
                              {order.order_status === "Delivered" && (
                                <p className="font-semibold text-foreground mt-1">
                                  {Number(item.price).toLocaleString("en-BD", {
                                    style: "currency",
                                    currency: "BDT",
                                  })}
                                </p>
                              )}
                            </div>

                            {/* Price */}
                            {order.order_status !== "Delivered" && (
                              <div className="text-center sm:text-right">
                                <p className="font-semibold text-foreground">
                                  {Number(item.price).toLocaleString("en-BD", {
                                    style: "currency",
                                    currency: "BDT",
                                  })}
                                </p>
                              </div>
                            )}

                            {/* Actions */}
                            {order.order_status === "Delivered" && (
                              <>
                                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                                  <Link
                                    to={`/product/${item.product_id}`}
                                    className="px-4 py-2 text-center glass-card hover:glow-on-hover animate-smooth text-sm"
                                  >
                                    Write Review
                                  </Link>

                                  <button className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm">
                                    Reorder
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Order Actions */}
                    {/* <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-[hsla(var(--glass-border))]">
                      <button className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm">
                        View Details
                      </button>

                      <button className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm">
                        Track Order
                      </button>

                      {order.order_status !== "Delivered" && (
                        <>
                          <div className="hidden sm:flex sm:flex-wrap gap-2">
                            {order.order_items.map((item) => (
                              <Link
                                key={item.product_id}
                                to={`/product/${item.product_id}`}
                                className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm"
                              >
                                Write Review for {item.title}
                              </Link>
                            ))}
                          </div>

                          <button className="hidden sm:block px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm">
                            Reorder
                          </button>
                        </>
                      )}

                      {order.order_status === "Processing" && (
                        <button className="px-4 py-2 glass-card hover:glow-on-hover animate-smooth text-sm text-destructive dark:text-pink-600">
                          Cancel Order
                        </button>
                      )}
                    </div> */}

                    {/* ===== Order Actions ===== */}
                    <div className="mt-6 pt-6 border-t border-[hsla(var(--glass-border))] space-y-3 sm:space-y-0 sm:flex sm:flex-wrap sm:gap-3">
                      {/* View & Track */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button className="px-4 py-2 glass-card hover:glow-on-hover text-sm w-full sm:w-auto">
                          View Details
                        </button>

                        <button className="px-4 py-2 glass-card hover:glow-on-hover text-sm w-full sm:w-auto">
                          Track Order
                        </button>
                      </div>

                      {/* Reviews */}
                      {order.order_status === "Delivered" && (
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
                          {order.order_items.map((item) => {
                            const truncateWords = (text, limit = 4) => {
                              if (!text) return "";
                              const words = text.split(" ");
                              return words.length > limit
                                ? words.slice(0, limit).join(" ") + "…"
                                : text;
                            };

                            return (
                              <Link
                                key={item.product_id}
                                to={`/product/${item.product_id}`}
                                title={item.title}
                                className="px-4 py-2 glass-card hover:glow-on-hover text-sm text-center w-full sm:w-auto"
                              >
                                Review__{truncateWords(item.title, 4)}
                              </Link>
                            );
                          })}

                          <button className="px-4 py-2 glass-card hover:glow-on-hover text-sm w-full sm:w-auto">
                            Reorder
                          </button>
                        </div>
                      )}

                      {/* {order.order_status !== "Delivered" && (
                        <div className="hidden sm:flex sm:flex-row sm:flex-wrap gap-2">
                          {order.order_items.map((item) => (
                            <Link
                              key={item.product_id}
                              to={`/product/${item.product_id}`}
                              title={item.title}
                              className="px-4 py-2 glass-card text-sm text-center w-full sm:w-auto truncate"
                            >
                              Review: {item.title}
                            </Link>
                          ))}

                          <button className="px-4 py-2 glass-card text-sm w-full sm:w-auto">
                            Reorder
                          </button>
                        </div>
                      )} */}

                      {/* Cancel */}
                      {order.order_status === "Processing" && (
                        <button className="px-4 py-2 glass-card hover:glow-on-hover text-sm text-destructive dark:text-pink-600 w-full sm:w-auto">
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Orders;
