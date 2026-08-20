import { team } from "../../data/team";
import styles from "./Team.module.css";

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Team = () => {
  return (
    <section className={styles.team}>
      <div className="container">
        <div className={styles.heading}>
          <p>Our People</p>
          <h2>Meet The Team</h2>
        </div>

        <div className={styles.grid}>
          {team.map((member) => (
            <div className={styles.card} key={member.id}>
              <div className={styles.avatar}>{getInitials(member.name)}</div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
