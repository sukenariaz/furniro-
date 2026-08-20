import { useState } from "react";
import styles from "./ProductTabs.module.css";

import desc1 from "../../assets/images/gallery/gallery1.jpg";
import desc2 from "../../assets/images/gallery/gallery2.jpg";

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <section className={styles.tabsSection}>
      <div className="container">

        <div className={styles.tabs}>

          <button
            className={
              activeTab === "description"
                ? styles.active
                : ""
            }
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>

          <button
            className={
              activeTab === "additional"
                ? styles.active
                : ""
            }
            onClick={() => setActiveTab("additional")}
          >
            Additional Information
          </button>

          <button
            className={
              activeTab === "reviews"
                ? styles.active
                : ""
            }
            onClick={() => setActiveTab("reviews")}
          >
            Reviews [{product.reviewCount || 5}]
          </button>

        </div>

        <div className={styles.content}>

          {activeTab === "description" && (
            <>
              <p>
                {product.description}
              </p>

              <p>
                Embodying the raw, wayward spirit of rock 'n' roll,
                the Kilburn portable active stereo speaker takes the
                unmistakable look and sound of Marshall, unplugs the
                chords, and takes the show on the road.
              </p>

              <div className={styles.images}>
                <img
                  src={desc1}
                  alt="Description 1"
                />

                <img
                  src={desc2}
                  alt="Description 2"
                />
              </div>
            </>
          )}

          {activeTab === "additional" && (
            <div className={styles.info}>

              <p>
                <strong>Weight:</strong> 25 kg
              </p>

              <p>
                <strong>Material:</strong> Solid Wood
              </p>

              <p>
                <strong>Warranty:</strong> 2 Years
              </p>

              <p>
                <strong>Country:</strong> Pakistan
              </p>

            </div>
          )}

          {activeTab === "reviews" && (
            <div className={styles.review}>

              <h3>
                Customer Reviews
              </h3>

              <p>
                ⭐⭐⭐⭐⭐
              </p>

              <p>
                Amazing quality and premium finish.
              </p>

              <p>
                Delivery was quick and packaging was excellent.
              </p>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default ProductTabs;