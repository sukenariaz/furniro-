import { useState } from "react";
import OrderSummary from "../OrderSummary/OrderSummary";
import styles from "./CheckoutForm.module.css";

const PAYMENT_METHODS = [
  {
    id: "bank",
    label: "Direct Bank Transfer",
    description:
      "Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.",
  },
  {
    id: "cod",
    label: "Cash On Delivery",
    description: null,
  },
];

const CheckoutForm = ({ items, subtotal, onPlaceOrder }) => {
  const [paymentMethod, setPaymentMethod] = useState("bank");

  return (
    <div className={styles.wrapper}>
      <OrderSummary items={items} subtotal={subtotal} />

      <div className={styles.payment}>
        {PAYMENT_METHODS.map((method) => (
          <div key={method.id} className={styles.method}>
            <label className={styles.methodLabel}>
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={paymentMethod === method.id}
                onChange={() => setPaymentMethod(method.id)}
              />
              {method.label}
            </label>

            {method.description && paymentMethod === method.id && (
              <p className={styles.methodDescription}>{method.description}</p>
            )}
          </div>
        ))}
      </div>

      <p className={styles.policy}>
        Your personal data will be used to process your order, support your
        experience throughout this website, and for other purposes described
        in our privacy policy.
      </p>

      <button
        type="button"
        className={styles.placeOrderBtn}
        onClick={() => onPlaceOrder(paymentMethod)}
      >
        Place Order
      </button>
    </div>
  );
};

export default CheckoutForm;
