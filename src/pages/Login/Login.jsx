import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Login.module.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(values.email, values.password);
      navigate("/account");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageBanner title="Login" breadcrumb={["Home", "Login"]} />

      <section className={`container ${styles.wrap}`}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Log in to your account</h2>

          <div className={styles.field}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="Abc@def.com"
              value={values.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={values.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </button>

          <p className={styles.altAction}>
            Don&rsquo;t have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </section>
    </>
  );
};

export default Login;
