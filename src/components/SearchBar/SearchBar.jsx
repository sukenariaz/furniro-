import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import products from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./SearchBar.module.css";

/**
 * Full-screen search overlay opened from the navbar search icon.
 * Filters the existing product catalog client-side, case-insensitively,
 * against title / subtitle / category.
 */
const SearchBar = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Focus the input as soon as the overlay opens.
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else {
      setQuery("");
    }
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();

  const results = trimmed
    ? products.filter((product) => {
        const haystack = `${product.title} ${product.subtitle} ${product.category}`.toLowerCase();
        return haystack.includes(trimmed);
      })
    : [];

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.inputRow}>
          <FiSearch className={styles.searchIcon} aria-hidden="true" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close search"
          >
            <FiX />
          </button>
        </div>

        <div className={styles.results}>
          {trimmed === "" && (
            <p className={styles.hint}>Start typing to search our catalog.</p>
          )}

          {trimmed !== "" && results.length === 0 && (
            <p className={styles.empty}>
              No products found for &ldquo;{query.trim()}&rdquo;.
            </p>
          )}

          {results.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className={styles.result}
              onClick={onClose}
            >
              <img src={product.image} alt={product.title} />

              <div className={styles.resultInfo}>
                <span className={styles.resultTitle}>{product.title}</span>
                <span className={styles.resultPrice}>
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
