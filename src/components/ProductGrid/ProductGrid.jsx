import { Link } from "react-router-dom";
import styles from "./ProductGrid.module.css";
import ProductCard from "../ProductCard/ProductCard";
import products from "../../data/products";

const ProductGrid = ({ page, limit, title, subtitle, showMoreLink }) => {
  let displayedProducts = products;

  if (page && limit) {
    // Shop page: paginate the full catalog.
    const startIndex = (page - 1) * limit;
    displayedProducts = products.slice(startIndex, startIndex + limit);
  } else if (limit) {
    // Home page: just show the first `limit` products.
    displayedProducts = products.slice(0, limit);
  }

  return (
    <section className={styles.products}>
      <div className="container">
        {(title || subtitle) && (
          <div className={styles.heading}>
            {subtitle && <p>{subtitle}</p>}
            {title && <h2>{title}</h2>}
          </div>
        )}

        <div className={styles.grid}>
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {showMoreLink && (
          <div className={styles.showMoreWrap}>
            <Link to={showMoreLink} className={styles.showMoreBtn}>
              Show More
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
