import { getRelatedProducts } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./RelatedProducts.module.css";

const RelatedProducts = ({ currentId, count = 4 }) => {
  const related = getRelatedProducts(currentId, count);

  if (!related.length) return null;

  return (
    <section className={styles.related}>
      <div className="container">
        <h2 className={styles.heading}>Related Products</h2>

        <div className={styles.grid}>
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
