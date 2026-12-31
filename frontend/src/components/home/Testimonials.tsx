import React, { useState, useEffect } from 'react';
import './Testimonials.css';
import helloImg from '../../assets/hello.png';
import person1 from '../../assets/people/1.webp';
import person2 from '../../assets/people/2.webp';
import person4 from '../../assets/people/4.webp';
import person3 from '../../assets/people/3.webp';
import vikramAvatar from '../../assets/people/vikram-avatar.jpg';
import bgImg from '../../assets/why us/bg.webp';

const testimonials = [
  {
    id: 1,
    quote: "“Sentr AI understood our operational requirements and helped us build a technology environment that is more reliable, secure, and easier to manage. Their team has been responsive throughout the engagement.”",
    name: "Rahul Mehta",
    title: "Head of Operations · Manufacturing",
    avatar: person1
  },
  {
    id: 2,
    quote: "“What stood out was their proactive approach. Instead of simply responding to issues, the team worked with us to identify potential gaps and improve our overall IT infrastructure.”",
    name: "Ankit Sharma",
    title: "IT Director · Enterprise Services",
    avatar: person2
  },
  {
    id: 3,
    quote: "“Sentr AI brought together infrastructure, security, and managed services under one team. This made it much easier for us to manage our technology requirements.”",
    name: "Priya Nair",
    title: "Technology & Digital Transformation Lead · Logistics",
    avatar: person4
  },
  {
    id: 4,
    quote: "“Aindri gave our supervisors live visibility across the shop floor without replacing our existing cameras. Response times to safety and line-stop events improved significantly.”",
    name: "Vikram Desai",
    title: "VP of Plant Engineering · Automotive",
    avatar: vikramAvatar
  },
  {
    id: 5,
    quote: "“Migrating our workloads to the cloud with Sentr AI was smooth and well-governed. Their team kept security, uptime, and cost visibility front and center throughout.”",
    name: "Daniel Brooks",
    title: "Head of IT Infrastructure · Enterprise Cloud",
    avatar: person3
  }
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <section
      className="testimonials-section section-y"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="testimonials__bg-overlay" aria-hidden="true" />
      <div className="container testimonials__container">
        <div className="testimonials__header">
          <h2 className="testimonials__heading">WHAT OUR CLIENTS SAY</h2>
          <div className="testimonials__header-right">
            <a
              href="https://www.google.com/search?q=sentr+ai&ie=UTF-8#lrd=0x390ce5e32ca786a7:0x29a4a49b64728dfe,3,,,,"
              target="_blank"
              rel="noopener noreferrer"
              className="testimonials__review-btn"
            >
              Write us a review
            </a>
          </div>
        </div>

        <div className="testimonials__content">
          {/* Left Column: Image */}
          <div className="testimonials__image-col">
            <div className="testimonials__image-wrap">
              <img src={helloImg} alt="Sentr AI team meeting" className="testimonials__image" />
              <div className="testimonials__floating-tag">
                Secure, reliable & expertly<br />managed technology operations.
              </div>
            </div>
          </div>

          {/* Right Column: Quote */}
          <div className="testimonials__quote-col">
            <div className="testimonials__quote-card">
              <p className="testimonials__quote-text">
                {testimonials[activeIndex].quote}
              </p>

              <div className="testimonials__quote-author">
                <strong>{testimonials[activeIndex].name}</strong>
                <span>{testimonials[activeIndex].title}</span>
              </div>

              <div className="testimonials__card-footer">
                {/* Client avatar dots */}
                <div className="testimonials__thumbnails" role="tablist" aria-label="Select testimonial">
                  {testimonials.map((t, index) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`testimonials__thumb ${index === activeIndex ? 'active' : ''}`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View testimonial from ${t.name}`}
                      aria-selected={index === activeIndex}
                    >
                      <img src={t.avatar} alt={t.name} className="testimonials__thumb-img" />
                    </button>
                  ))}
                </div>

                <div className="testimonials__controls">
                  <button className="testimonials__btn" onClick={prevTestimonial} aria-label="Previous">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                  </button>
                  <button className="testimonials__btn" onClick={nextTestimonial} aria-label="Next">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
