import styles from "./Features.module.css";

import {
  Trophy,
  BadgeCheck,
  Truck,
  Headset,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Trophy,
    title: "High Quality",
    subtitle: "Crafted from top materials",
  },
  {
    id: 2,
    icon: BadgeCheck,
    title: "Warranty Protection",
    subtitle: "Over 2 years",
  },
  {
    id: 3,
    icon: Truck,
    title: "Free Shipping",
    subtitle: "Order over 150 $",
  },
  {
    id: 4,
    icon: Headset,
    title: "24 / 7 Support",
    subtitle: "Dedicated support",
  },
];

const Features = () => {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.grid}>
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div className={styles.card} key={item.id}>
                <Icon size={48} strokeWidth={1.8} />

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;