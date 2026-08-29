import { useState, useMemo } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { ChevronRight, BoxSelect, Loader2 } from "lucide-react";
import Container from "../../components/common/Container";
import CheckoutSection from "../../components/checkout/CheckoutSection";
import CustomerInfo from "../../components/checkout/CustomerInfo";
import ShippingAddress from "../../components/checkout/ShippingAddress";
import ShippingMethod, { shippingOptions } from "../../components/checkout/ShippingMethod";
import PaymentMethod, { paymentOptions } from "../../components/checkout/PaymentMethod";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice } from "../../utils/formatPrice";
import { isValidEmail, isValidPKPhone, isNotEmpty } from "../../utils/validators";
import { placeOrder } from "../../services/orderService";

export default function Checkout() {
  const { cartItems, subtotal, discount, clearCart } = useCart();
  const { user, saveAddress } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
  });
  const [selectedAddressId, setSelectedAddressId] = useState(user?.addresses?.find((a) => a.isDefault)?.id || user?.addresses?.[0]?.id || "");
  const [showNewForm, setShowNewForm] = useState(!user?.addresses?.length);
  const [addressForm, setAddressForm] = useState({ label: "", line1: "", city: "", province: "Sindh", postalCode: "" });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);

  const savedAddresses = user?.addresses || [];
  const shippingCost = shippingOptions.find((s) => s.id === shippingMethod)?.cost || 0;
  const total = subtotal - discount + shippingCost;

  const resolvedAddress = useMemo(() => {
    if (!showNewForm) return savedAddresses.find((a) => a.id === selectedAddressId);
    return addressForm;
  }, [showNewForm, savedAddresses, selectedAddressId, addressForm]);

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  function updateCustomer(field, value) {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  }
  function updateAddressForm(field, value) {
    setAddressForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!isNotEmpty(customer.name)) next.name = "Name is required.";
    if (!isValidPKPhone(customer.phone)) next.phone = "Enter a valid phone number, e.g. 0300-1234567.";
    if (!isValidEmail(customer.email)) next.email = "Enter a valid email address.";
    if (showNewForm || !resolvedAddress) {
      if (!isNotEmpty(addressForm.line1)) next.line1 = "Street address is required.";
      if (!isNotEmpty(addressForm.city)) next.city = "City is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handlePlaceOrder() {
    if (!validate()) {
      showToast("Please fix the highlighted fields before placing your order.", { type: "error" });
      return;
    }
    setPlacing(true);
    try {
      if (user && showNewForm && addressForm.line1) {
        saveAddress({ ...addressForm, label: addressForm.label || "Address", isDefault: savedAddresses.length === 0 });
      }
      const order = await placeOrder({
        items: cartItems,
        customer,
        address: showNewForm ? addressForm : resolvedAddress,
        shippingMethod,
        paymentMethod,
        subtotal,
        discount,
        shipping: shippingCost,
        tax: 0,
      });
      clearCart();
      showToast(`Order ${order.id} placed successfully!`, { type: "success" });
      navigate(`/checkout/confirmation/${order.id}`, { state: { order } });
    } catch {
      showToast("Something went wrong placing your order. Please try again.", { type: "error" });
    } finally {
      setPlacing(false);
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <Link to="/cart" className="hover:text-accent">Cart</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Checkout</span>
      </nav>

      <h1 className="text-2xl font-semibold text-text tracking-tight mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <CheckoutSection step={1} title="Contact Information">
            <CustomerInfo form={customer} onChange={updateCustomer} errors={errors} />
          </CheckoutSection>

          <CheckoutSection step={2} title="Shipping Address">
            <ShippingAddress
              savedAddresses={savedAddresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={setSelectedAddressId}
              showNewForm={showNewForm}
              onToggleNewForm={() => setShowNewForm((v) => !v)}
              form={addressForm}
              onFormChange={updateAddressForm}
              errors={errors}
            />
          </CheckoutSection>

          <CheckoutSection step={3} title="Shipping Method">
            <ShippingMethod value={shippingMethod} onChange={setShippingMethod} />
          </CheckoutSection>

          <CheckoutSection step={4} title="Payment Method">
            <PaymentMethod value={paymentMethod} onChange={setPaymentMethod} />
          </CheckoutSection>
        </div>

        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 card p-5">
            <h2 className="text-sm font-semibold text-text mb-4">Review Order</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
              {cartItems.map((entry) => (
                <div key={entry.product.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                    <BoxSelect size={18} className="text-text-faint" strokeWidth={1.2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text truncate">{entry.product.name}</p>
                    <p className="text-[11px] text-text-faint">Qty: {entry.quantity}</p>
                  </div>
                  <span className="font-mono text-xs text-text shrink-0">{formatPrice(entry.product.discountPrice * entry.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="h-px bg-border-subtle mb-4" />

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center justify-between text-text-muted">
                <span>Subtotal</span>
                <span className="font-mono text-text">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-success">
                  <span>Discount</span>
                  <span className="font-mono">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-text-muted">
                <span>Shipping</span>
                <span className="font-mono text-text">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
              </div>
            </div>

            <div className="h-px bg-border-subtle mb-4" />

            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-semibold text-text">Grand Total</span>
              <span className="font-mono text-lg font-semibold text-text">{formatPrice(total)}</span>
            </div>

            <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary w-full">
              {placing ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Placing Order…
                </>
              ) : (
                "Place Order"
              )}
            </button>
            <p className="text-[11px] text-text-faint text-center mt-3">
              You'll receive an order confirmation via email and WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
