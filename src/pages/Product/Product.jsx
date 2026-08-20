import { useParams } from "react-router-dom";

import styles from "./Product.module.css";

import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import ProductGallery from "../../components/ProductGallery/ProductGallery";
import ProductInfo from "../../components/ProductInfo/ProductInfo";
import ProductTabs from "../../components/ProductTabs/ProductTabs";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";
import CartDrawer from "../../components/CartDrawer/CartDrawer";
import { useCart } from "../../hooks/useCart";

import { products } from "../../data/products";

const Product = () => {
  const { id } = useParams();
  const { cartOpen, closeCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product Not Found</h2>
      </div>
    );
  }

  return (
    <>
      <Breadcrumb
        title={product.title}
        breadcrumb={["Home", "Shop", product.title]}
      />

      <section className={styles.productSection}>
        <div className="container">
          <div className={styles.productWrapper}>
            <ProductGallery
              images={product.gallery || [product.image]}
            />

            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      <ProductTabs product={product} />

      <RelatedProducts currentId={product.id} />

      <CartDrawer open={cartOpen} close={closeCart} />
    </>
  );
};

export default Product;
