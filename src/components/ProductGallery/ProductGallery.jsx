import { useState } from "react";
import styles from "./ProductGallery.module.css";

const ProductGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(
    images[0] || ""
  );

  return (
    <div className={styles.gallery}>
      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <button
            key={index}
            className={`${styles.thumb} ${
              selectedImage === image ? styles.active : ""
            }`}
            onClick={() => setSelectedImage(image)}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
            />
          </button>
        ))}
      </div>

      <div className={styles.preview}>
        <img
          src={selectedImage}
          alt="Product"
          className={styles.mainImage}
        />
      </div>
    </div>
  );
};

export default ProductGallery;