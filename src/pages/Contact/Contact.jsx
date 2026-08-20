import { MapPin, Phone, Clock } from "lucide-react";
import PageBanner from "../../components/PageBanner/PageBanner";
import ContactForm from "../../components/ContactForm/ContactForm";
import Features from "../../components/Features/Features";
import styles from "./Contact.module.css";

const CONTACT_INFO = [
  {
    id: 1,
    icon: MapPin,
    title: "Address",
    lines: ["400 University Drive Suite 200 Coral", "Gables, FL 33134 USA"],
  },
  {
    id: 2,
    icon: Phone,
    title: "Phone",
    lines: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"],
  },
  {
    id: 3,
    icon: Clock,
    title: "Working Time",
    lines: ["Monday-Friday: 9:00 - 22:00", "Saturday-Sunday: 9:00 - 21:00"],
  },
];

const Contact = () => {
  return (
    <>
      <PageBanner title="Contact" breadcrumb={["Home", "Contact"]} />

      <section className={`container ${styles.contactSection}`}>
        <div className={styles.heading}>
          <h2>Get In Touch With Us</h2>
          <p>
            For more information about our product &amp; services, please
            feel free to drop us an email. Our staff will always be there
            to help you out. Do not hesitate!
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.info}>
            {CONTACT_INFO.map((item) => {
              const Icon = item.icon;
              return (
                <div className={styles.infoCard} key={item.id}>
                  <span className={styles.iconCircle}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <h4>{item.title}</h4>
                    {item.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.formCard}>
            <ContactForm />
          </div>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            title="Furniro location map"
            className={styles.map}
            src="https://www.openstreetmap.org/export/embed.html?bbox=-80.28%2C25.72%2C-80.24%2C25.76&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Features />
    </>
  );
};

export default Contact;
