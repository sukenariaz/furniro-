import { categories } from '../../data/categories';
import styles from './Categories.module.css';

/**
 * "Browse The Range" section — displays product categories as
 * rounded image cards with a label underneath.
 */
const Categories = () => {
  return (
    <section className={`section ${styles.categories}`}>
      <div className="container">
        <div className={styles.heading}>
          <h2>Browse The Range</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className={styles.grid}>
          {categories.map((category) => (
            <div key={category.id} className={styles.card}>
              <img src={category.image} alt={category.name} loading="lazy" />
              <span>{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
