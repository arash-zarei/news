import { FiArrowUpRight, FiCompass } from "react-icons/fi";
import { Link } from "react-router-dom";
import MissionCard from "./MissionCard/MissionCard";
import styles from "./MissionSpotlight.module.css";

function MissionSpotlight({ data = [] }) {
  if (!data.length) return null;

  const [featuredMission, ...otherMissions] = data;

  return (
    <section className={styles["mission-spotlight"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>BEYOND EARTH</span>
          <h2 className={styles["section-title"]}>Mission Spotlight</h2>
          <p className={styles["section-description"]}>
            Follow the missions, discoveries, and events shaping humanity's
            journey into space.
          </p>
        </div>
        <Link to="/articles" className={styles["view-all"]}>
          Explore Space News
          <FiArrowUpRight />
        </Link>
      </div>
      <div className={styles["missions-grid"]}>
        <MissionCard mission={featuredMission} featured />
        <div className={styles["secondary-missions"]}>
          {otherMissions.slice(0, 2).map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </div>
      </div>
      <div className={styles["mission-footer"]}>
        <div className={styles["footer-icon"]}>
          <FiCompass />
        </div>
        <p>EXPLORING THE FRONTIERS OF SPACE, ONE MISSION AT A TIME.</p>
        <span className={styles["footer-line"]} />
      </div>
    </section>
  );
}

export default MissionSpotlight;
