import { useState } from "react";
import { FiArrowRight, FiCheckCircle, FiMail, FiSend } from "react-icons/fi";
import styles from "./Newsletter.module.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const submitHandler = (event) => {
    event.preventDefault();

    setError("");
    setIsSubmitted(false);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitted(true);
    setEmail("");
  };

  const changeHandler = (event) => {
    setEmail(event.target.value);

    if (error) {
      setError("");
    }

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  return (
    <section className={styles["newsletter"]}>
      <div className={styles["newsletter-background"]} />
      <div className={styles["newsletter-content"]}>
        <div className={styles["newsletter-icon"]}>
          <FiSend />
        </div>
        <span className={styles["newsletter-eyebrow"]}>
          STAY CONNECTED WITH THE COSMOS
        </span>
        <h2 className={styles["newsletter-title"]}>
          Stay Ahead of
          <span> the Universe.</span>
        </h2>
        <p className={styles["newsletter-description"]}>
          Get the latest space discoveries, mission updates, and extraordinary
          stories delivered straight to your inbox.
        </p>
        <form
          className={styles["newsletter-form"]}
          onSubmit={submitHandler}
          noValidate
        >
          <div className={styles["input-wrapper"]}>
            <FiMail className={styles["input-icon"]} />
            <input
              type="email"
              value={email}
              onChange={changeHandler}
              placeholder="Enter your email address"
              aria-label="Email address"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "newsletter-error" : undefined}
            />
            <button type="submit" className={styles["subscribe-button"]}>
              Subscribe
              <FiArrowRight />
            </button>
          </div>
          {error && (
            <p
              className={styles["form-message-error"]}
              id="newsletter-error"
              role="alert"
            >
              {error}
            </p>
          )}
          {isSubmitted && (
            <p className={styles["form-message-success"]} role="status">
              <FiCheckCircle />
              Thanks for your interest! Newsletter subscriptions are not
              available yet.
            </p>
          )}
        </form>
        <div className={styles["newsletter-footer"]}>
          <span>NO SPAM. JUST SPACE.</span>
          <span className={styles["footer-dot"]} />
          <span>EXPLORE BEYOND EARTH.</span>
        </div>
      </div>
      <div className={styles["newsletter-decoration"]}>
        <div className={styles["orbit-circle"]} />
        <div className={styles["orbit-circle-inner"]} />
        <div className={styles["orbit-planet"]} />
      </div>
    </section>
  );
}

export default Newsletter;
