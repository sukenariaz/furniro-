import { useState } from "react";
import PageBanner from "../../components/PageBanner/PageBanner";
import BlogPostList from "../../components/BlogPostList/BlogPostList";
import BlogSidebar from "../../components/BlogSidebar/BlogSidebar";
import Pagination from "../../components/Pagination/Pagination";
import Features from "../../components/Features/Features";
import { blogPosts } from "../../data/blogPosts";
import styles from "./Blog.module.css";

const POSTS_PER_PAGE = 4;

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  return (
    <>
      <PageBanner title="Blog" breadcrumb={["Home", "Blog"]} />

      <section className={`container ${styles.blogSection}`}>
        <div className={styles.layout}>
          <div className={styles.main}>
            <BlogPostList posts={paginatedPosts} />
          </div>

          <BlogSidebar
            searchTerm={searchTerm}
            onSearchChange={(value) => {
              setSearchTerm(value);
              setCurrentPage(1);
            }}
          />
        </div>
      </section>

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <Features />
    </>
  );
};

export default Blog;
