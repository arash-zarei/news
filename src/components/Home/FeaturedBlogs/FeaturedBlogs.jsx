import { FiArrowRight } from "react-icons/fi";
import BlogCard from "./BlogCard/BlogCard";
import styles from "./FeaturedBlogs.module.css";

function FeaturedBlogs({ data = [] }) {
  if (!data.length) return null;

  const [featuredBlog, ...otherBlogs] = data;

  return (
    <section className={styles["featured-blogs"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>
            BEYOND THE HEADLINES
          </span>
          <h2 className={styles["section-title"]}>Featured Blogs</h2>
          <p className={styles["section-description"]}>
            Explore deeper perspectives, expert insights, and stories that take
            you beyond the latest space headlines.
          </p>
        </div>
        <a href="/blogs" className={styles["view-all"]}>
          Explore All Blogs
          <FiArrowRight />
        </a>
      </div>
      <div className={styles["blogs-grid"]}>
        <BlogCard blog={featuredBlog} featured />

        <div className={styles["secondary-blogs"]}>
          {otherBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBlogs;
