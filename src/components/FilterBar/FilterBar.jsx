import styles from "./FilterBar.module.css";

import { SlidersHorizontal, LayoutGrid, Rows3 } from "lucide-react";

const FilterBar = () => {
  return (
    <section className={styles.filterBar}>
      <div className="container">

        <div className={styles.wrapper}>

          <div className={styles.left}>

            <button className={styles.iconButton}>
              <SlidersHorizontal size={20} />
              <span>Filter</span>
            </button>

            <button className={styles.viewButton}>
              <LayoutGrid size={20} />
            </button>

            <button className={styles.viewButton}>
              <Rows3 size={20} />
            </button>

            <div className={styles.divider}></div>

            <p>Showing 1–16 of 32 results</p>

          </div>

          <div className={styles.right}>

            <label>
              Show
              <select>
                <option>16</option>
                <option>8</option>
                <option>24</option>
                <option>32</option>
              </select>
            </label>

            <label>
              Sort By
              <select>
                <option>Default</option>
                <option>Price</option>
                <option>Name</option>
                <option>Newest</option>
              </select>
            </label>

          </div>

        </div>

      </div>
    </section>
  );
};

export default FilterBar;