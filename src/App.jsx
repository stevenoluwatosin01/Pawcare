import { useEffect, useState, Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Layout from "./components/layout/Layout.jsx";
import LoadingScreen from "./components/common/LoadingScreen.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Adoption = lazy(() => import("./pages/Adoption.jsx"));
const Grooming = lazy(() => import("./pages/Grooming.jsx"));
const Doctors = lazy(() => import("./pages/Doctors.jsx"));
const Booking = lazy(() => import("./pages/Booking.jsx"));
const Testimonials = lazy(() => import("./pages/Testimonials.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  const [firstLoad, setFirstLoad] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 60, easing: "ease-out-cubic" });
    const t = setTimeout(() => setFirstLoad(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {firstLoad && <LoadingScreen />}
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/adoption" element={<Adoption />} />
            <Route path="/grooming" element={<Grooming />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
