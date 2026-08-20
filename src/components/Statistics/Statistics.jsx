import styles from "./Statistics.module.css";

const STATS = [
  { id: 1, value: "10.5k", label: "Happy Customers" },
  { id: 2, value: "33", label: "Design Awards Won" },
  { id: 3, value: "48", label: "Cities Served" },
  { id: 4, value: "150+", label: "Furniture Designs" },
];

const Statistics = () => {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((stat) => (
            <div className={styles.card} key={stat.id}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
