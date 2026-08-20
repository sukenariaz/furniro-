import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import BillingDetails from "../../components/BillingDetails/BillingDetails";
import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
import { useCart } from "../../hooks/useCart";
import styles from "./Checkout.module.css";

const INITIAL_BILLING = {
  firstName: "",
  lastName: "",
  companyName: "",
  country: "",
  street: "",
  town: "",
  province: "",
  zip: "",
  phone: "",
  email: "",
  additionalInfo: "",
};

const REQUIRED_FIELDS = [
  "firstName",
  "lastName",
  "country",
  "street",
  "town",
  "province",
  "zip",
  "phone",
  "email",
];

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [billing, setBilling] = useState(INITIAL_BILLING);
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      setError("Your cart is empty — add a product before checking out.");
      return;
    }

    const missing = REQUIRED_FIELDS.filter((field) => !billing[field].trim());

    if (missing.length > 0) {
      setError("Please fill in all required billing details before placing your order.");
      return;
    }

    setError("");
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <>
        <PageBanner title="Checkout" breadcrumb={["Home", "Checkout"]} />

        <section className={`container ${styles.confirmation}`}>
          <h2>Thank you for your order!</h2>
          <p>
            Your order has been placed successfully. A confirmation email
            will be sent to {billing.email}.
          </p>
          <Link to="/shop" className={styles.shopBtn}>
            Continue Shopping
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageBanner title="Checkout" breadcrumb={["Home", "Checkout"]} />

      <section className={`container ${styles.checkoutSection}`}>
        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.layout}>
          <BillingDetails values={billing} onChange={setBilling} />

          <CheckoutForm
            items={items}
            subtotal={subtotal}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>
      </section>
    </>
  );
};

export default Checkout;
