import BlogCard from "../BlogCard/BlogCard";
import styles from "./BlogsGrid.module.css";

function BlogsGrid({ data = [] }) {
  if (!data.length) return null;

  return (
    <section className={styles["blogs-grid-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <span className={styles["grid-eyebrow"]}>THE ORBIT JOURNAL</span>
          <h2 className={styles["grid-title"]}>Latest Stories</h2>
        </div>
        <span className={styles["blogs-count"]}>
          {data.length} {data.length === 1 ? "STORY" : "STORIES"}
        </span>
      </div>
      <div className={styles["blogs-grid"]}>
        {data.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
}

export default BlogsGrid;
