import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegCalendar, FaRegUser } from "react-icons/fa";
import { blogPosts } from "../../data/content.js";
import SectionHead from "../ui/SectionHead.jsx";
import Button from "../ui/Button.jsx";
import "./BlogPreview.css";

export default function BlogPreview() {
  const posts = blogPosts.slice(0, 3);
  return (
    <section className="section blog-preview">
      <div className="container">
        <div className="services-head-row">
          <SectionHead eyebrow="From The Blog" title="Pet-care guidance worth reading." />
          <Button to="/blog" variant="outline" icon={FaArrowRight}>Visit The Blog</Button>
        </div>
        <div className="grid grid-3">
          {posts.map((p, i) => (
            <motion.div
              key={p.id}
              className="blog-card card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={`/blog/${p.id}`} className="blog-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="tag">{p.category}</span>
              </Link>
              <div className="blog-body">
                <div className="blog-meta">
                  <span><FaRegUser /> {p.author}</span>
                  <span><FaRegCalendar /> {p.date}</span>
                </div>
                <h3><Link to={`/blog/${p.id}`}>{p.title}</Link></h3>
                <p>{p.excerpt}</p>
                <Link to={`/blog/${p.id}`} className="learn-more">Read More <FaArrowRight /></Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
