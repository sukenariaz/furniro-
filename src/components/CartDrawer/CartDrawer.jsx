import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./CartDrawer.module.css";

const CartDrawer = ({ open, close }) => {
  const { items, subtotal, removeFromCart } = useCart();

  const isOpen = open !== undefined ? open : false;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          <motion.aside
            className={styles.drawer}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className={styles.header}>
              <h3>Shopping Cart</h3>
              <button
                className={styles.closeBtn}
                onClick={close}
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.items}>
              {items.length === 0 ? (
                <p className={styles.empty}>Your cart is empty.</p>
              ) : (
                items.map((item) => (
                  <div key={item.lineId} className={styles.item}>
                    <img src={item.image} alt={item.title} />

                    <div className={styles.info}>
                      <p className={styles.title}>{item.title}</p>
                      <p className={styles.qtyPrice}>
                        {item.quantity} &times; {formatPrice(item.price)}
                      </p>
                    </div>

                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.lineId)}
                      aria-label={`Remove ${item.title}`}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className={styles.footer}>
              <div className={styles.subtotalRow}>
                <span>Subtotal</span>
                <span className={styles.subtotalValue}>
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className={styles.actions}>
                <Link to="/cart" className={styles.linkBtn} onClick={close}>
                  Cart
                </Link>
                <Link
                  to="/checkout"
                  className={styles.linkBtn}
                  onClick={close}
                >
                  Checkout
                </Link>
                <Link to="/shop" className={styles.linkBtn} onClick={close}>
                  Comparison
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
