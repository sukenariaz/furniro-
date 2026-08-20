import { formatPrice } from "../../utils/formatPrice";
import styles from "./OrderSummary.module.css";

const OrderSummary = ({ items, subtotal, shipping = 0 }) => {
  const total = subtotal + shipping;

  return (
    <div className={styles.summary}>
      <div className={styles.header}>
        <span>Product</span>
        <span>Subtotal</span>
      </div>

      <div className={styles.items}>
        {items.map((item) => (
          <div key={item.lineId} className={styles.item}>
            <span>
              {item.title} <span className={styles.qty}>x {item.quantity}</span>
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className={styles.row}>
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className={styles.row}>
        <span>Shipping</span>
        <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
      </div>

      <div className={styles.totalRow}>
        <span>Total</span>
        <span className={styles.total}>{formatPrice(total)}</span>
      </div>
    </div>
  );
};

export default OrderSummary;
