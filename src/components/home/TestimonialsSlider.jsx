import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { testimonials } from "../../data/content.js";
import SectionHead from "../ui/SectionHead.jsx";
import "swiper/css";
import "swiper/css/pagination";
import "./TestimonialsSlider.css";

export default function TestimonialsSlider() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <SectionHead center eyebrow="Testimonials" title="Stories from the families we care for." />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={28}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          className="testimonial-swiper"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="testimonial-card">
                <FaQuoteLeft className="quote-icon" />
                <div className="stars">
                  {Array.from({ length: t.rating }).map((_, i) => <FaStar key={i} />)}
                </div>
                <p>{t.quote}</p>
                <div className="testimonial-person">
                  <img src={t.image} alt={t.name} />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.pet}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
