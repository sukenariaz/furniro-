import { useState } from "react";
import { useCart } from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductInfo.module.css";

const ProductInfo = ({ product }) => {
  const { addToCart } = useCart();

  const [size, setSize] = useState(
    product.sizes?.[0] || "L"
  );

  const [color, setColor] = useState(
    product.colors?.[0] || "#816DFA"
  );

  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, { size, color, quantity });
  };

  return (
    <div className={styles.info}>

      <h1>{product.title}</h1>

      <h2>
        {formatPrice(product.price)}
      </h2>

      <div className={styles.rating}>
        <span className={styles.stars}>
          ★★★★★
        </span>

        <span className={styles.review}>
          {product.reviewCount || 5} Customer Review
        </span>
      </div>

      <p className={styles.description}>
        {product.description}
      </p>

      {/* Size */}

      <div className={styles.option}>
        <h4>Size</h4>

        <div className={styles.sizeGroup}>
          {product.sizes?.map((item) => (
            <button
              key={item}
              onClick={() => setSize(item)}
              className={
                size === item
                  ? styles.activeSize
                  : styles.size
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}

      <div className={styles.option}>
        <h4>Color</h4>

        <div className={styles.colorGroup}>
          {product.colors?.map((item) => (
            <button
              key={item}
              onClick={() => setColor(item)}
              className={`${styles.color} ${
                color === item
                  ? styles.activeColor
                  : ""
              }`}
              style={{
                backgroundColor: item
              }}
              aria-label={`Select color ${item}`}
            />
          ))}
        </div>
      </div>

      {/* Buttons */}

      <div className={styles.actions}>

        <div className={styles.quantity}>

          <button onClick={decrease} aria-label="Decrease quantity">
            -
          </button>

          <span>{quantity}</span>

          <button onClick={increase} aria-label="Increase quantity">
            +
          </button>

        </div>

        <button
          className={styles.cartBtn}
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>

        <button className={styles.compareBtn}>
          + Compare
        </button>

      </div>

      <hr />

      <div className={styles.meta}>

        <p>
          <strong>SKU</strong> :
          <span>{product.sku}</span>
        </p>

        <p>
          <strong>Category</strong> :
          <span>{product.category}</span>
        </p>

        <p>
          <strong>Tags</strong> :
          <span>
            {product.tags?.join(", ")}
          </span>
        </p>

        <p>
          <strong>Share</strong> :
          <span>
            Facebook • LinkedIn • Twitter
          </span>
        </p>

      </div>

    </div>
  );
};

export default ProductInfo;
