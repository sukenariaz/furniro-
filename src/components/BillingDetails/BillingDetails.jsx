import styles from "./BillingDetails.module.css";

const BillingDetails = ({ values, onChange }) => {
  const handleChange = (e) => {
    onChange({ ...values, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.billing}>
      <h2>Billing details</h2>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={values.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={values.lastName}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="companyName">Company Name (Optional)</label>
        <input
          id="companyName"
          name="companyName"
          type="text"
          value={values.companyName}
          onChange={handleChange}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="country">Country / Region</label>
        <select
          id="country"
          name="country"
          value={values.country}
          onChange={handleChange}
          required
        >
          <option value="">Select a country</option>
          <option value="Pakistan">Pakistan</option>
          <option value="United States">United States</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="India">India</option>
          <option value="United Arab Emirates">United Arab Emirates</option>
          <option value="Australia">Australia</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="street">Street Address</label>
        <input
          id="street"
          name="street"
          type="text"
          value={values.street}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="town">Town / City</label>
        <input
          id="town"
          name="town"
          type="text"
          value={values.town}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="province">Province</label>
        <input
          id="province"
          name="province"
          type="text"
          value={values.province}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="zip">ZIP Code</label>
        <input
          id="zip"
          name="zip"
          type="text"
          value={values.zip}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="additionalInfo">Additional Information</label>
        <textarea
          id="additionalInfo"
          name="additionalInfo"
          rows={4}
          placeholder="Notes about your order, e.g. special notes for delivery"
          value={values.additionalInfo}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default BillingDetails;
