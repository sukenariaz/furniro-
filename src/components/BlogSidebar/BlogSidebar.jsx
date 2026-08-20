import { Search } from "lucide-react";
import { blogPosts, blogCategories } from "../../data/blogPosts";
import styles from "./BlogSidebar.module.css";

const BlogSidebar = ({ searchTerm, onSearchChange }) => {
  const recentPosts = blogPosts.slice(0, 4);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search blog posts"
        />
        <Search size={18} />
      </div>

      <div className={styles.block}>
        <h4>Categories</h4>
        <ul>
          {blogCategories.map((category) => (
            <li key={category.id}>
              <span>{category.name}</span>
              <span className={styles.count}>{category.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.block}>
        <h4>Recent Posts</h4>
        <ul className={styles.recentList}>
          {recentPosts.map((post) => (
            <li key={post.id}>
              <img src={post.image} alt={post.title} />
              <div>
                <p className={styles.recentTitle}>{post.title}</p>
                <span className={styles.recentDate}>{post.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default BlogSidebar;
