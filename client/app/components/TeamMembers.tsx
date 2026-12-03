import Image from "next/image";
import styles from "./TeamMembers.module.css";
 import { TeamMember } from "../types";

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.33 0-8 1.67-8 5v1h16v-1c0-3.33-4.67-5-8-5Z" />
    </svg>
  );
}
 
export default function TeamMembers({
  members,
  heading = "Team members",
}: {
  members: TeamMember[];
  heading?: string;
}) {
  return (
    <section>
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.team}>
        {members.map((member, i) => (
          <li key={i} className={styles.member}>
            <div className={styles.avatar}>
              {member.avatar ? (
                <Image src={member.avatar} alt={member.name} fill sizes="44px" />
              ) : (
                <PersonIcon />
              )}
            </div>
            <span className={styles.text}>
              <strong>{member.name}</strong>
              <br />
              {member.role}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
 