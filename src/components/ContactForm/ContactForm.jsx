import { useState } from "react";
import styles from "./ContactForm.module.css";

const INITIAL_STATE = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [values, setValues] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setValues(INITIAL_STATE);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          placeholder="Abc"
          value={values.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          placeholder="Abc@def.com"
          value={values.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="This is an optional"
          value={values.subject}
          onChange={handleChange}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Hi! I'd like to ask about"
          value={values.message}
          onChange={handleChange}
          required
        />
      </div>

      {submitted && (
        <p className={styles.success}>
          Thanks for reaching out — we'll get back to you shortly.
        </p>
      )}

      <button type="submit" className={styles.submitBtn}>
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
