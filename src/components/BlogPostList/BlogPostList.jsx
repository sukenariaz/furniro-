import BlogCard from "../BlogCard/BlogCard";
import styles from "./BlogPostList.module.css";

const BlogPostList = ({ posts }) => {
  if (!posts.length) {
    return <p className={styles.empty}>No posts match your search.</p>;
  }

  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default BlogPostList;
