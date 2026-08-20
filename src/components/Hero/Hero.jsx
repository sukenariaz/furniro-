import styles from "./Hero.module.css";
import heroBg from "../../assets/images/hero/hero-bg.png";

const Hero = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className={styles.container}>
        <div className={styles.card}>
          <span className={styles.tag}>New Arrival</span>

          <h1>
            Discover Our
            <br />
            New Collection
          </h1>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Ut elit tellus, luctus nec ullamcorper mattis.
          </p>

          <button>BUY NOW</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;