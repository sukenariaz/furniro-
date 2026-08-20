import { Calendar, User } from "lucide-react";
import styles from "./BlogCard.module.css";

const BlogCard = ({ post }) => {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={post.image} alt={post.title} loading="lazy" />
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span>
            <User size={14} /> {post.author}
          </span>
          <span>
            <Calendar size={14} /> {post.date}
          </span>
          <span className={styles.category}>{post.category}</span>
        </div>

        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>

        <button className={styles.readMore}>Read more</button>
      </div>
    </article>
  );
};

export default BlogCard;
