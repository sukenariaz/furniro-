import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { quantity: 1 });
  };

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.title} loading="lazy" />

        {product.badge && (
          <span
            className={`${styles.badge} ${
              product.badge.type === "sale" ? styles.badgeSale : styles.badgeNew
            }`}
          >
            {product.badge.label}
          </span>
        )}

        <div className={styles.overlay}>
          <button
            type="button"
            className={styles.cartBtn}
            onClick={handleAddToCart}
          >
            Add to cart
          </button>

          <div className={styles.overlayLinks}>
            <button type="button">Share</button>
            <button type="button">Compare</button>
            <button type="button">Like</button>
          </div>
        </div>
      </div>

      <div className={styles.info}>
        <span className={styles.title}>{product.title}</span>
        <p className={styles.subtitle}>{product.subtitle}</p>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>

          {product.oldPrice && (
            <del className={styles.oldPrice}>{formatPrice(product.oldPrice)}</del>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
