import { X } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./CartItem.module.css";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const lineTotal = item.price * item.quantity;

  return (
    <div className={styles.row}>
      <div className={styles.product}>
        <img src={item.image} alt={item.title} />
        <div className={styles.productInfo}>
          <p className={styles.title}>{item.title}</p>
          {(item.size || item.color) && (
            <p className={styles.variant}>
              {item.size && <span>Size: {item.size}</span>}
              {item.color && (
                <span className={styles.colorSwatch}>
                  Color:
                  <i style={{ backgroundColor: item.color }} />
                </span>
              )}
            </p>
          )}
        </div>
      </div>

      <div className={styles.price} data-label="Price">
        {formatPrice(item.price)}
      </div>

      <div className={styles.quantity} data-label="Quantity">
        <button
          onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <div className={styles.subtotal} data-label="Subtotal">
        {formatPrice(lineTotal)}
      </div>

      <button
        className={styles.removeBtn}
        onClick={() => removeFromCart(item.lineId)}
        aria-label={`Remove ${item.title} from cart`}
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default CartItem;
