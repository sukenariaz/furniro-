import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const LINK_COLUMNS = [
  {
    title: 'Links',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Shop', path: '/shop' },
      { label: 'About', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Payment Options', path: '/contact' },
      { label: 'Returns', path: '/contact' },
      { label: 'Privacy Policies', path: '/contact' },
    ],
  },
];

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Placeholder — wire up to a real newsletter endpoint later.
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <p className={styles.logo}>Funiro.</p>
          <address>
            400 University Drive Suite 200 Coral
            <br />
            Gables,
            <br />
            FL 33134 USA
          </address>
        </div>

        {LINK_COLUMNS.map((col) => (
          <div key={col.title} className={styles.col}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={styles.col}>
          <h4>Newsletter</h4>
          <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>2023 Funiro. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
