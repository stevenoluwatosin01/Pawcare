import { useParams, Link } from "react-router-dom";
import { FaRegCalendar, FaRegUser, FaArrowLeft } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import { blogPosts } from "../data/content.js";
import NotFound from "./NotFound.jsx";
import "./BlogPost.css";

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find((b) => String(b.id) === id);
  const related = blogPosts.filter((b) => b.id !== post?.id).slice(0, 3);

  if (!post) return <NotFound />;

  return (
    <>
      <SEO title={post.title} description={post.excerpt} />
      <article className="blog-post">
        <div className="blog-post-hero">
          <img src={post.image} alt={post.title} />
        </div>
        <div className="container blog-post-body">
          <Link to="/blog" className="back-link"><FaArrowLeft /> Back to Blog</Link>
          <span className="tag">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="blog-post-meta">
            <span><FaRegUser /> {post.author}</span>
            <span><FaRegCalendar /> {post.date}</span>
          </div>
          <div className="blog-post-content">
            <p>{post.excerpt}</p>
            <p>
              Our veterinary team wrote this guide to help owners recognise the everyday signs
              worth a conversation with their vet. As always, this article is educational and
              doesn't replace an in-person exam — if something feels off with your pet, book a
              visit and we'll take a proper look.
            </p>
            <h3>Key takeaways</h3>
            <ul>
              <li>Small behavioural changes are often the earliest signal.</li>
              <li>Routine check-ups catch far more than emergency visits ever will.</li>
              <li>When in doubt, a quick call to the clinic costs nothing.</li>
            </ul>
          </div>

          <div className="related-posts">
            <h4>Related Articles</h4>
            <div className="grid grid-3">
              {related.map((r) => (
                <Link to={`/blog/${r.id}`} key={r.id} className="related-card">
                  <img src={r.image} alt={r.title} loading="lazy" />
                  <p>{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
