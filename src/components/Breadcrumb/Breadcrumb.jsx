import { Link } from "react-router-dom";
import styles from "./Breadcrumb.module.css";

const Breadcrumb = ({ title, breadcrumb = [] }) => {
  return (
    <section className={styles.breadcrumb}>
      <div className="container">
        <div className={styles.wrapper}>
          {breadcrumb.map((item, index) => {
            const last = index === breadcrumb.length - 1;

            return (
              <div key={index} className={styles.item}>
                {last ? (
                  <span className={styles.current}>{item}</span>
                ) : (
                  <>
                    <Link
                      to={item === "Home" ? "/" : "/shop"}
                      className={styles.link}
                    >
                      {item}
                    </Link>

                    <span className={styles.arrow}>
                      &gt;
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;