import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Banner from "../../components/Banner/Banner";
import { products } from "../../data/products";
import styles from "./Home.module.css";
import gallery1 from "../../assets/images/gallery/gallery1.jpg";
import gallery2 from "../../assets/images/gallery/gallery2.jpg";
import gallery3 from "../../assets/images/gallery/gallery3.jpg";
import gallery4 from "../../assets/images/gallery/gallery4.jpg";
import gallery5 from "../../assets/images/gallery/gallery5.jpg";
import gallery6 from "../../assets/images/gallery/gallery6.jpg";
import gallery7 from "../../assets/images/gallery/gallery7.jpg";
import gallery8 from "../../assets/images/gallery/gallery8.jpg";
import gallery9 from "../../assets/images/gallery/gallery9.jpg";

const GALLERY_IMAGES = [
  { id: 1, src: gallery1 },
  { id: 2, src: gallery2 },
  { id: 3, src: gallery3 },
  { id: 4, src: gallery4 },
  { id: 5, src: gallery5 },
  { id: 6, src: gallery6 },
  { id: 7, src: gallery7 },
  { id: 8, src: gallery8 },
  { id: 9, src: gallery9 },
];

const Home = () => {
  return (
    <>
      <Hero />

      <Categories />

      <ProductGrid
  title="Our Products"
  limit={8}
  showMoreLink="/shop"
/>

      <Banner />

      <section className={styles.gallery}>
        <div className="container">

          <div className={styles.heading}>
            <p>Share your setup with</p>
            <h2>#FuniroFurniture</h2>
          </div>

          <div className={styles.grid}>
            {GALLERY_IMAGES.map((image) => (
              <img
                key={image.id}
                src={image.src}
                alt={`Gallery ${image.id}`}
                className={styles[`img${image.id}`]}
                loading="lazy"
              />
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;