import styles from "./PageBanner.module.css";

import logo from "../../assets/images/banner//logo.png";
import banner from "../../assets/images/banner/shop-banner.jpg";

const PageBanner = ({ title, breadcrumb }) => {
  return (
    <section
      className={styles.banner}
      style={{
        backgroundImage: `url(${banner})`,
      }}
    >
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <img
          src={logo}
          alt="Furniro"
          className={styles.logo}
        />

        <h1>{title}</h1>

        <div className={styles.breadcrumb}>
          {breadcrumb.map((item, index) => (
            <span key={index}>
              {item}

              {index !== breadcrumb.length - 1 && (
                <span className={styles.arrow}> &gt; </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PageBanner;