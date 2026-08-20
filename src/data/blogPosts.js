import gallery1 from "../assets/images/gallery/gallery1.jpg";
import gallery2 from "../assets/images/gallery/gallery2.jpg";
import gallery3 from "../assets/images/gallery/gallery3.jpg";
import gallery4 from "../assets/images/gallery/gallery4.jpg";
import gallery5 from "../assets/images/gallery/gallery5.jpg";
import gallery6 from "../assets/images/gallery/gallery6.jpg";

export const blogPosts = [
  {
    id: 1,
    title: "Going all-in with millennial design",
    excerpt:
      "A look at how soft curves, warm neutrals, and multi-purpose pieces became the defining look of modern small-space living.",
    image: gallery1,
    date: "14 Oct 2024",
    category: "Wood",
    author: "Admin",
  },
  {
    id: 2,
    title: "Exploring new ways of decorating",
    excerpt:
      "Layering texture, mixing eras, and other low-risk ways to make a room feel considered instead of matched.",
    image: gallery2,
    date: "10 Oct 2024",
    category: "Handmade",
    author: "Admin",
  },
  {
    id: 3,
    title: "Handmade pieces that took time to make",
    excerpt:
      "Inside the workshop process behind our slowest, most labor-intensive furniture — and why the extra time shows.",
    image: gallery3,
    date: "02 Oct 2024",
    category: "Interior",
    author: "Admin",
  },
  {
    id: 4,
    title: "Modern home in Milan",
    excerpt:
      "A walkthrough of a Milan apartment that leans on natural light and a restrained material palette to feel bigger than it is.",
    image: gallery4,
    date: "25 Sep 2024",
    category: "Design",
    author: "Admin",
  },
  {
    id: 5,
    title: "Colorful office redesign",
    excerpt:
      "How one studio used color-blocking and modular furniture to turn a flat, gray office into a space people actually enjoy.",
    image: gallery5,
    date: "18 Sep 2024",
    category: "Business",
    author: "Admin",
  },
  {
    id: 6,
    title: "Small rooms, smart storage",
    excerpt:
      "Practical furniture choices for tight floor plans that don't sacrifice style for square footage.",
    image: gallery6,
    date: "09 Sep 2024",
    category: "Wood",
    author: "Admin",
  },
];

export const blogCategories = [
  { id: 1, name: "Crafts", count: 2 },
  { id: 2, name: "Design", count: 8 },
  { id: 3, name: "Handmade", count: 7 },
  { id: 4, name: "Interior", count: 1 },
  { id: 5, name: "Wood", count: 6 },
];

export const getPostById = (id) =>
  blogPosts.find((post) => String(post.id) === String(id));

export default blogPosts;
