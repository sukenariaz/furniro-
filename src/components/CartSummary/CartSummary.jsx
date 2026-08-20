import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./CartSummary.module.css";

const CartSummary = ({ subtotal }) => {
  return (
    <div className={styles.summary}>
      <h3>Cart Totals</h3>

      <div className={styles.row}>
        <span>Subtotal</span>
        <span className={styles.value}>{formatPrice(subtotal)}</span>
      </div>

      <div className={styles.row}>
        <span>Total</span>
        <span className={styles.total}>{formatPrice(subtotal)}</span>
      </div>

      <Link to="/checkout" className={styles.checkoutBtn}>
        Checkout
      </Link>
    </div>
  );
};

export default CartSummary;
