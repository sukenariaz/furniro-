import { Link, useNavigate } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Account.module.css";

const Account = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <PageBanner title="My Account" breadcrumb={["Home", "Account"]} />

      <section className={`container ${styles.wrap}`}>
        {isLoggedIn ? (
          <div className={styles.card}>
            <h2>Welcome back, {user?.name}</h2>
            <p className={styles.email}>{user?.email}</p>

            <div className={styles.section}>
              <h3>Orders</h3>
              <p className={styles.muted}>You have no orders yet.</p>
            </div>

            <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div className={styles.card}>
            <h2>You&rsquo;re not logged in</h2>
            <p className={styles.muted}>
              Log in to view your account and order history.
            </p>
            <div className={styles.actions}>
              <Link to="/login" className={styles.primaryBtn}>
                Login
              </Link>
              <Link to="/register" className={styles.secondaryBtn}>
                Register
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Account;
