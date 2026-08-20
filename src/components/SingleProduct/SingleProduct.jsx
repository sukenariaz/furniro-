import { useState } from "react";
import { useParams } from "react-router-dom";

import styles from "./SingleProduct.module.css";

import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import ProductGallery from "../../components/ProductGallery/ProductGallery";
import ProductInfo from "../../components/ProductInfo/ProductInfo";
import ProductTabs from "../../components/ProductTabs/ProductTabs";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";
import CartDrawer from "../../components/CartDrawer/CartDrawer";

import { products } from "../../data/products";

const SingleProduct = () => {
  const { id } = useParams();

  const [cartOpen, setCartOpen] = useState(false);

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

            <ProductInfo
              product={product}
              openCart={() => setCartOpen(true)}
            />

          </div>

        </div>
      </section>

      <ProductTabs product={product} />

      <RelatedProducts
        currentId={product.id}
      />

      <CartDrawer
        open={cartOpen}
        close={() => setCartOpen(false)}
      />
    </>
  );
};

export default SingleProduct;