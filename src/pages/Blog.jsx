import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRegCalendar, FaRegUser } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import { blogPosts, blogCategories } from "../data/content.js";
import "../components/home/BlogPreview.css";
import "./Blog.css";

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? blogPosts : blogPosts.filter((b) => b.category === filter);

  return (
    <>
      <SEO title="Blog" description="Pet-care articles from PawCare's veterinary team." />
      <PageHeader title="The PawCare Blog" subtitle="Practical, vet-written guidance for happier, healthier pets." />

      <section className="section blog-page">
        <div className="container">
          <div className="filter-row">
            {blogCategories.map((cat) => (
              <button key={cat} className={`filter-chip ${filter === cat ? "active" : ""}`} onClick={() => setFilter(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-3">
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  className="blog-card card"
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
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
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
