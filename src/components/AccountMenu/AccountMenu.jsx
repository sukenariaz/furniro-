import { Link } from "react-router-dom";
import styles from "./AccountMenu.module.css";

/**
 * Small dropdown anchored under the navbar account icon. Shows
 * Login/Register when signed out, or account links + Logout when
 * signed in. Closing (outside click, link click, Escape) is handled
 * by the parent Navbar, which owns the open state.
 */
const AccountMenu = ({ isLoggedIn, user, onNavigate, onLogout }) => {
  return (
    <div className={styles.menu} role="menu">
      {isLoggedIn ? (
        <>
          <p className={styles.greeting}>
            Hi, <strong>{user?.name}</strong>
          </p>

          <Link to="/account" className={styles.item} onClick={onNavigate} role="menuitem">
            My Account
          </Link>

          <Link to="/account" className={styles.item} onClick={onNavigate} role="menuitem">
            Orders
          </Link>

          <button
            type="button"
            className={`${styles.item} ${styles.logoutBtn}`}
            onClick={onLogout}
            role="menuitem"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className={styles.item} onClick={onNavigate} role="menuitem">
            Login
          </Link>

          <Link to="/register" className={styles.item} onClick={onNavigate} role="menuitem">
            Register
          </Link>
        </>
      )}
    </div>
  );
};

export default AccountMenu;
