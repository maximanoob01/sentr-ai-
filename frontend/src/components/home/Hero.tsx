import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import hero2Bg from '../../assets/hero2.png';
import heroVideo from '../../assets/hero.mp4';
import person1 from '../../assets/people/1.webp';
import person2 from '../../assets/people/2.webp';
import person4 from '../../assets/people/4.webp';
import cctvImg from '../../assets/aindri/cctv.webp';
import warehouseImg from '../../assets/aindri/warehouse.webp';
import team21Img from '../../assets/21.png';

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

const ARC_CARDS = [
  { id: 'area-1', kind: 'area', title: 'Intelligence in Every Decision' },
  { id: 'dark-1', kind: 'dark', text: 'Expertise', accent: 'that Combines AI, Data & Industrial Security' },
  { id: 'glass-1', kind: 'glass', title: 'Edge Vision', sub: 'Connect existing CCTV' },
  { id: 'photo-1', kind: 'photo', image: cctvImg, stat1Label: 'Uptime', stat1: '99.9%', stat2Label: 'Alerts', stat2: '<50ms' },
  { id: 'metrics-1', kind: 'metrics', title: 'System Health', value: '99.9%', sub: 'SLA Active' },
  { id: 'bars-1', kind: 'bars', title: 'Live Production Output' },
  { id: 'tags-1', kind: 'tags', stat: '100+', label: 'Deployments' },
  { id: 'alert-1', kind: 'alert', title: '24/7 Zero Trust', value: '98.4%', sub: 'Endpoints Protected' },
  { id: 'photo-3', kind: 'photo', image: team21Img, stat1Label: 'Clients', stat1: '100+', stat2Label: 'Support', stat2: '24/7' },
  { id: 'photo-2', kind: 'photo', image: warehouseImg, stat1Label: 'Plants', stat1: '40+', stat2Label: 'Cameras', stat2: '2.4k' },
  { id: 'glass-2', kind: 'glass', title: 'Cloud Ops', sub: 'Azure & AWS Managed' },
  { id: 'metrics-2', kind: 'metrics', title: 'Aindri IMS', value: '24/7', sub: 'Real-Time AI' },
] as const;

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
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
        <video
          className="hero__bg-img"
          src={heroVideo}
          poster={hero2Bg}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="container hero__container">
        <div className={`hero__content-centered${isScrolled ? ' hero__content-centered--scrolled' : ''}`}>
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

      <div className="hero__arc-carousel" aria-hidden="true">
        <div className="hero__arc-stage">
          <div className="hero__arc-ring">
            {ARC_CARDS.map((card, index) => (
              <div
                key={card.id}
                className={`hero-arc-card hero-arc-card--${card.kind}`}
                style={{ '--i': index } as React.CSSProperties}
              >
                {card.kind === 'area' && (
                  <>
                    <div className="hero-arc-card__title">{card.title}</div>
                    <svg className="hero-arc-card__area-svg" viewBox="0 0 180 76" fill="none">
                      <defs>
                        <linearGradient id={`areaGrad-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 64 L26 52 L54 58 L82 36 L112 42 L142 22 L180 12 L180 76 L0 76 Z"
                        fill={`url(#areaGrad-${card.id})`}
                      />
                      <path
                        d="M0 64 L26 52 L54 58 L82 36 L112 42 L142 22 L180 12"
                        stroke="#0ea5e9"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}

                {card.kind === 'dark' && (
                  <p className="hero-arc-card__statement">
                    {card.text} <span className="hero-arc-card__lime-dot" /> {card.accent}
                  </p>
                )}

                {card.kind === 'glass' && (
                  <div className="hero-arc-card__glass-inner">
                    <span className="hero-arc-card__plus">+</span>
                    <strong>{card.title}</strong>
                    <small>{card.sub}</small>
                  </div>
                )}

                {card.kind === 'photo' && (
                  <>
                    <img src={card.image} alt="" className="hero-arc-card__photo" />
                    <div className="hero-arc-card__photo-pills">
                      <div>
                        <span>{card.stat1Label}</span>
                        <strong>{card.stat1}</strong>
                      </div>
                      <div>
                        <span>{card.stat2Label}</span>
                        <strong>{card.stat2}</strong>
                      </div>
                    </div>
                  </>
                )}

                {card.kind === 'metrics' && (
                  <>
                    <div className="hero-arc-card__mini-label">{card.title}</div>
                    <div className="hero-arc-card__metric-row">
                      <strong>{card.value}</strong>
                      <span>{card.sub}</span>
                    </div>
                    <div className="hero-arc-card__progress"><i /></div>
                    <div className="hero-arc-card__list">
                      <div><i /><span>Aindri IMS</span><b>OK</b></div>
                      <div><i /><span>OT/IT Guard</span><b>OK</b></div>
                      <div><i /><span>Cloud Ops</span><b>OK</b></div>
                    </div>
                  </>
                )}

                {card.kind === 'bars' && (
                  <>
                    <div className="hero-arc-card__title">{card.title}</div>
                    <div className="hero-arc-card__bars">
                      {[32, 46, 38, 62, 54, 72, 60, 88].map((h, idx) => (
                        <i key={idx} style={{ height: `${h}%` }} className={idx === 7 ? 'is-active' : ''} />
                      ))}
                    </div>
                  </>
                )}

                {card.kind === 'tags' && (
                  <>
                    <div className="hero-arc-card__chips">
                      <span>AI</span>
                      <span>MES</span>
                      <span>IoT</span>
                      <span>Cloud</span>
                    </div>
                    <div className="hero-arc-card__big-stat">
                      <span>{card.label}</span>
                      <strong>{card.stat}</strong>
                    </div>
                  </>
                )}

                {card.kind === 'alert' && (
                  <>
                    <div className="hero-arc-card__alert-head">
                      <span>{card.title}</span>
                      <i />
                    </div>
                    <div className="hero-arc-card__alert-body">
                      <strong>{card.value}</strong>
                      <span>{card.sub}</span>
                      <div className="hero-arc-card__mini-tags">
                        <b>EDR</b>
                        <b>IAM</b>
                        <b>SOC</b>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
