import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Home from "../pages/Home";
import ComingSoon from "../pages/ComingSoon";
import NotFound from "../pages/NotFound";
import Products from "../pages/products/Products";
import CategoryProducts from "../pages/products/CategoryProducts";
import BrandProducts from "../pages/products/BrandProducts";
import SearchResults from "../pages/shop/SearchResults";
import Deals from "../pages/shop/Deals";
import Brands from "../pages/brands/Brands";
import ProductDetails from "../pages/products/ProductDetails";
import Wishlist from "../pages/shop/Wishlist";
import Compare from "../pages/shop/Compare";
import Cart from "../pages/shop/Cart";
import Checkout from "../pages/shop/Checkout";
import OrderConfirmation from "../pages/shop/OrderConfirmation";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import AccountLayout from "../pages/account/AccountLayout";
import Account from "../pages/account/Account";
import Orders from "../pages/account/Orders";
import OrderDetails from "../pages/account/OrderDetails";
import Addresses from "../pages/account/Addresses";
import Invoices from "../pages/account/Invoices";
import Warranty from "../pages/account/Warranty";
import Support from "../pages/account/Support";
import Notifications from "../pages/account/Notifications";
import Profile from "../pages/account/Profile";
import BecomePartner from "../pages/business/BecomePartner";
import PartnerLogin from "../pages/business/PartnerLogin";
import PartnerDashboard from "../pages/business/PartnerDashboard";
import BulkOrder from "../pages/business/BulkOrder";
import RequestQuote from "../pages/business/RequestQuote";
import Quotes from "../pages/business/Quotes";
import CorporateSales from "../pages/business/CorporateSales";
import SellerProtectedRoute from "../components/common/SellerProtectedRoute";
import SellerLogin from "../pages/seller/SellerLogin";
import SellerLayout from "../pages/seller/SellerLayout";
import SellerDashboard from "../pages/seller/SellerDashboard";
import SellerProducts from "../pages/seller/SellerProducts";
import SellerInventory from "../pages/seller/SellerInventory";
import SellerOrders from "../pages/seller/SellerOrders";
import SellerCustomers from "../pages/seller/SellerCustomers";
import SellerRFQs from "../pages/seller/SellerRFQs";
import SellerReturns from "../pages/seller/SellerReturns";
import SellerRefunds from "../pages/seller/SellerRefunds";
import SellerReviews from "../pages/seller/SellerReviews";
import SellerNotifications from "../pages/seller/SellerNotifications";
import SellerAnalytics from "../pages/seller/SellerAnalytics";
import SellerSettings from "../pages/seller/SellerSettings";

// Phase 4 ships cart, checkout, authentication and the full customer
// account dashboard (orders, tracking, addresses, invoices, warranty,
// support, notifications, profile) on top of Phases 1–3.
const stub = (title, phase) => <ComingSoon title={title} phase={phase} />;

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        {/* Phase 2 — Catalog */}
        <Route path="/products" element={<Products />} />
        <Route path="/products/:brand/:slug" element={<ProductDetails />} />
        <Route path="/categories/:category" element={<CategoryProducts />} />
        <Route path="/categories/:category/:subcategory" element={<CategoryProducts />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/brands/:slug" element={<BrandProducts />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/deals" element={<Deals />} />

        {/* Phase 3 — Product experience */}
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/compare" element={<Compare />} />

        {/* Phase 4 — Cart & Checkout */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/checkout/confirmation/:orderId" element={<OrderConfirmation />} />

        {/* Phase 4 — Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Phase 4 — Customer Account */}
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Account />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />
          <Route path="addresses" element={<Addresses />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="support" element={<Support />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Phase 5 — B2B */}
        <Route path="/business/become-partner" element={<BecomePartner />} />
        <Route path="/business/partner-login" element={<PartnerLogin />} />
        <Route
          path="/business/partner-dashboard"
          element={
            <ProtectedRoute>
              <PartnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/business/bulk-order" element={<BulkOrder />} />
        <Route path="/business/request-quote" element={<RequestQuote />} />
        <Route
          path="/business/quotes"
          element={
            <ProtectedRoute>
              <Quotes />
            </ProtectedRoute>
          }
        />
        <Route path="/business/corporate-sales" element={<CorporateSales />} />

        {/* Solutions */}
        <Route path="/solutions" element={stub("Solutions", "Phase 2")} />
        <Route path="/solutions/build-network" element={stub("Build Your Network", "Phase 2")} />

        {/* Support */}
        <Route path="/support" element={stub("Support Center", "Phase 6")} />
        <Route path="/support/warranty" element={stub("Warranty", "Phase 6")} />
        <Route path="/support/rma" element={stub("RMA", "Phase 6")} />
        <Route path="/support/faqs" element={stub("FAQs", "Phase 6")} />
        <Route path="/support/contact" element={stub("Contact", "Phase 6")} />

        {/* Resources */}
        <Route path="/resources/blog" element={stub("Blog", "Phase 2")} />
        <Route path="/resources/blog/:slug" element={stub("Article", "Phase 2")} />
        <Route path="/resources/buying-guides" element={stub("Buying Guides", "Phase 2")} />
        <Route path="/resources/product-guides" element={stub("Product Guides", "Phase 2")} />
        <Route path="/resources/downloads" element={stub("Downloads", "Phase 2")} />
        <Route path="/resources/case-studies" element={stub("Case Studies", "Phase 2")} />
        <Route path="/resources/events" element={stub("Events", "Phase 2")} />

        {/* Company & legal */}
        <Route path="/about" element={stub("About Us", "Phase 2")} />
        <Route path="/careers" element={stub("Careers", "Phase 2")} />
        <Route path="/legal/privacy-policy" element={stub("Privacy Policy", "Phase 2")} />
        <Route path="/legal/terms" element={stub("Terms & Conditions", "Phase 2")} />
        <Route path="/legal/return-policy" element={stub("Return Policy", "Phase 2")} />
        <Route path="/legal/refund-policy" element={stub("Refund Policy", "Phase 2")} />
        <Route path="/legal/shipping-policy" element={stub("Shipping Policy", "Phase 2")} />
        <Route path="/legal/warranty-policy" element={stub("Warranty Policy", "Phase 2")} />

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Seller dashboard — separate chrome (SellerLayout), no customer Header/Footer */}
      <Route path="/seller/login" element={<SellerLogin />} />
      <Route
        path="/seller"
        element={
          <SellerProtectedRoute>
            <SellerLayout />
          </SellerProtectedRoute>
        }
      >
        <Route index element={<SellerDashboard />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="inventory" element={<SellerInventory />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="customers" element={<SellerCustomers />} />
        <Route path="rfqs" element={<SellerRFQs />} />
        <Route path="returns" element={<SellerReturns />} />
        <Route path="refunds" element={<SellerRefunds />} />
        <Route path="reviews" element={<SellerReviews />} />
        <Route path="notifications" element={<SellerNotifications />} />
        <Route path="analytics" element={<SellerAnalytics />} />
        <Route path="settings" element={<SellerSettings />} />
      </Route>
    </Routes>
  );
}
