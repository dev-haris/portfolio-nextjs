'use client';

import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import testimonials from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials-inner">
        <header className="testimonials-header">
          <span className="testimonials-label">Testimonials</span>
        </header>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          loop
          speed={600}
          className="testimonials-swiper"
        >
          {testimonials.map(({ quote, name, role, company }) => (
            <SwiperSlide key={name + company}>
              <figure className="testimonial-card">
                <span className="testimonial-quote-mark" aria-hidden="true">"</span>
                <blockquote className="testimonial-quote">{quote}</blockquote>
                <figcaption className="testimonial-author">
                  <span className="testimonial-name">{name}</span>
                  <span className="testimonial-meta">
                    {role} · {company}
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
