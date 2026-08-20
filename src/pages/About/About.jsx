import { Link } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import Statistics from "../../components/Statistics/Statistics";
import Team from "../../components/Team/Team";
import Features from "../../components/Features/Features";
import styles from "./About.module.css";

import room1 from "../../assets/images/banner/room1.png";
import room2 from "../../assets/images/banner/room2.png";

const About = () => {
  return (
    <>
      <PageBanner title="About" breadcrumb={["Home", "About"]} />

      <section className={`container ${styles.story}`}>
        <div className={styles.storyText}>
          <p className={styles.eyebrow}>Our Story</p>
          <h2>Furniture crafted for the way you actually live</h2>
          <p>
            Furniro started as a small workshop with one goal: build
            furniture that feels as good as it looks. What began with a
            handful of handmade chairs has grown into a full collection of
            sofas, tables, lighting, and decor — but the workshop mindset
            never left. Every piece is still designed around comfort,
            durability, and honest materials.
          </p>
          <p>
            Today Furniro works with a small network of makers who share the
            same standard for craftsmanship, so every product that reaches
            your home has been shaped by hand, not just assembled on a line.
          </p>
        </div>

        <div className={styles.storyImage}>
          <img src={room1} alt="Furniro furnished living room" />
        </div>
      </section>

      <section className={`container ${styles.mvGrid}`}>
        <div className={styles.mvCard}>
          <h3>Our Mission</h3>
          <p>
            To make thoughtfully designed, well-built furniture accessible
            to every home — without cutting corners on quality or comfort.
          </p>
        </div>

        <div className={styles.mvCard}>
          <h3>Our Vision</h3>
          <p>
            To become the most trusted furniture brand for people who care
            about how a space feels, not just how it looks in a photo.
          </p>
        </div>
      </section>

      <Statistics />

      <section className={`container ${styles.split}`}>
        <div className={styles.splitImage}>
          <img src={room2} alt="Furniro furniture detail" />
        </div>

        <div className={styles.splitText}>
          <p className={styles.eyebrow}>Why Furniro</p>
          <h2>Built by people who care about the details</h2>
          <p>
            From the frame to the finish, we look at every step of the
            process as a chance to do it a little better. That means solid
            joinery instead of staples, natural finishes instead of shortcuts,
            and packaging that gets your furniture to you in the same
            condition it left the workshop.
          </p>
          <Link to="/shop" className={styles.ctaLink}>
            Explore The Collection
          </Link>
        </div>
      </section>

      <Team />

      <Features />

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2>Ready to find your next favorite piece?</h2>
          <p>Browse the full collection and furnish your space with Furniro.</p>
          <Link to="/shop" className={styles.ctaBtn}>
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
