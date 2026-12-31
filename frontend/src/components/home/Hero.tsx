import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import hero2Bg from '../../assets/hero2.png';
import person1 from '../../assets/people/1.webp';
import person2 from '../../assets/people/2.webp';
import person4 from '../../assets/people/4.webp';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Hide hero text upward on scroll, drop back in when returning to top
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fade-in-up observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = heroRef.current?.querySelectorAll('.fade-in-up');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-label="Sentr AI hero">
      {/* Background elements */}
      <div className="hero__bg" aria-hidden="true">
        <img
          src={hero2Bg}
          alt=""
          className="hero__bg-img"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container hero__container">
        <div className={`hero__content-centered${isScrolled ? ' hero__content-centered--scrolled' : ''}`}>
          <div className="hero__slide-wrap">
            <h1 className="hero__headline-new">
              AI, Cloud, Security &amp; Enterprise IT. Built for Modern Business.
            </h1>
            <p className="hero__sub-new">
              We help factories and businesses run smarter and safer with AI camera monitoring, IoT automation, cloud infrastructure, cybersecurity, and managed IT support.
            </p>
          </div>

          <div className="hero__cta-row">
            <Link to="/solutions" className="hero__btn-primary">
              Explore Our Solutions
            </Link>

            {/* Social Proof Avatar Trust Badge moved to right of buttons */}
            <div className="hero__trust-badge">
              <div className="hero__trust-avatars">
                <img
                  src={person1}
                  alt="Rahul Mehta"
                  title="Rahul Mehta · Head of Operations"
                  className="hero__trust-avatar"
                />
                <img
                  src={person2}
                  alt="Ankit Sharma"
                  title="Ankit Sharma · IT Director"
                  className="hero__trust-avatar"
                />
                <img
                  src={person4}
                  alt="Priya Nair"
                  title="Priya Nair · Digital Transformation Lead"
                  className="hero__trust-avatar"
                />
              </div>
              <div className="hero__trust-content">
                <span className="hero__trust-text">
                  Trusted by <strong className="hero__trust-count">100+</strong> manufacturers
                </span>
                <span className="hero__trust-sub">
                  &amp; businesses across industries
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
