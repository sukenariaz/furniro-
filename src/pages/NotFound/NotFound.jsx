import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
  return (
    <div className={`container ${styles.page}`}>
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className={styles.homeBtn}>
        Back To Home
      </Link>
    </div>
  );
};

export default NotFound;
