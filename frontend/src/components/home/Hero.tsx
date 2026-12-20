import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import hero1Bg from '../../assets/hero1.png';
import ConstellationGrid from '../ui/constellation-grid';
import person1 from '../../assets/people/1.webp';
import person2 from '../../assets/people/2.webp';
import person4 from '../../assets/people/4.webp';

const SLIDES = [
  {
    label: '01 — Industrial AI',
    headline: 'Intelligent Monitoring. Built for Modern Industry.',
    sub: 'Transform factory operations with AI-powered monitoring, real-time insights, IoT integration, and predictive intelligence.',
  },
  {
    label: '02 — Cybersecurity',
    headline: 'Secure Your Business. Strengthen Your Digital Future.',
    sub: 'Protect identities, infrastructure, cloud environments, and digital workplaces with proactive cybersecurity solutions.',
  },
  {
    label: '03 — Cloud & Microsoft Azure',
    headline: 'Modern Cloud Infrastructure. Built Around Your Business.',
    sub: 'Modernize infrastructure, migrate workloads, strengthen cloud security, and build scalable solutions with Microsoft and Azure technologies.',
  },
  {
    label: '04 — Enterprise IT & Infrastructure',
    headline: 'Technology That Keeps Your Business Moving.',
    sub: 'Build a stronger IT foundation with enterprise infrastructure, digital workplace solutions, hardware, asset management, and technology support.',
  },
  {
    label: '05 — Managed Services',
    headline: 'One Technology Partner. Multiple Business Solutions.',
    sub: 'Simplify technology management with enterprise IT, cybersecurity, cloud infrastructure, managed services, and ongoing operational support.',
  },
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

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

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % SLIDES.length);
        setAnimating(false);
      }, 400); // half of CSS transition
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="hero" ref={heroRef} aria-label="Sentr AI hero">
      {/* Background elements */}
      <div className="hero__bg" aria-hidden="true">
        <img
          src={hero1Bg}
          alt=""
          fetchPriority="high"
          decoding="async"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
        />
        <div
          className="hero__bg-overlay"
          style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.42)' }}
        />
        <ConstellationGrid
          showDefaultOverlay={false}
          transparentBg={true}
          nodeColor="15, 23, 42"
          accentColor="0, 196, 161"
          className="hero__constellation"
        />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container hero__container">
        <div className="hero__content-centered">
          {/* Slide indicator dots */}
          <div className="hero__dots fade-in-up" style={{ transitionDelay: '0.05s' }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`hero__dot${i === current ? ' hero__dot--active' : ''}`}
                onClick={() => {
                  setAnimating(true);
                  setTimeout(() => {
                    setCurrent(i);
                    setAnimating(false);
                  }, 400);
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <div className={`hero__slide-wrap${animating ? ' hero__slide-wrap--out' : ' hero__slide-wrap--in'}`}>
            <h1 className="hero__headline-new">
              {slide.headline}
            </h1>
            <p className="hero__sub-new">
              {slide.sub}
            </p>
          </div>

          <div className="hero__cta-row">
            <Link to="/solutions" className="hero__btn-primary">
              Explore Our Solutions
            </Link>

            {/* Social Proof Avatar Trust Badge moved to right of buttons */}
            <div className="hero__trust-badge fade-in-up" style={{ transitionDelay: '0.2s' }}>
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
