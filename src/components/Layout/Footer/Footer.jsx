import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { GiOrbit } from "react-icons/gi";
import { FiArrowUpRight, FiGithub, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";
import { discoverLinks, exploreLinks } from "../../../constants/constants";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer-main"]}>
        <div className={styles["container"]}>
          <div className={styles["footer-grid"]}>
            <div className={styles["footer-brand"]}>
              <Link to="/" className={styles["brand"]}>
                <span className={styles["brand-icon"]}>
                  <GiOrbit />
                </span>
                <span className={styles["brand-info"]}>
                  <span className={styles["brand-name"]}>ORBIT</span>
                  <span className={styles["brand-caption"]}>SPACE NEWS</span>
                </span>
              </Link>
              <p className={styles["brand-description"]}>
                Your daily destination for the latest news, discoveries, and
                developments in space exploration.
              </p>
              <div className={styles["social-links"]}>
                <a
                  href="https://github.com/arash-zarei"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FiGithub />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <FiInstagram />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <FiYoutube />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                >
                  <FiTwitter />
                </a>
              </div>
            </div>
            <div className={styles["footer-column"]}>
              <h3 className={styles["footer-title"]}>Explore</h3>
              <ul>
                {exploreLinks.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles["footer-column"]}>
              <h3 className={styles["footer-title"]}>Discover</h3>
              <ul>
                {discoverLinks.map((item) => (
                  <li key={item.query}>
                    <Link to={`/search?q=${encodeURIComponent(item.query)}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles["footer-column"]}>
              <h3 className={styles["footer-title"]}>About</h3>
              <ul>
                <li>
                  <a
                    href="https://www.nasa.gov/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    NASA
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.spacex.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    SpaceX
                  </a>
                </li>
                <li>
                  <a
                    href="https://api.spaceflightnewsapi.net/v4/docs"
                    target="_blank"
                    rel="noreferrer"
                  >
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles["footer-highlight"]}>
            <div>
              <span className={styles["highlight-label"]}>BEYOND EARTH</span>
              <h3>Stay curious. Keep exploring.</h3>
              <p>
                Discover the stories shaping our understanding of the universe.
              </p>
            </div>
            <span className={styles["highlight-icon"]}>
              <GiOrbit />
            </span>
          </div>
        </div>
      </div>
      <div className={styles["footer-bottom"]}>
        <div className={styles["container"]}>
          <p>
            © {currentYear} <strong>ORBIT</strong>. All rights reserved.
          </p>
          <div className={styles["footer-bottom-links"]}>
            <span>Powered by Spaceflight News API</span>
            <a
              href="https://api.spaceflightnewsapi.net/v4/docs"
              target="_blank"
              rel="noreferrer"
              aria-label="Spaceflight News API documentation"
            >
              API Docs
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
