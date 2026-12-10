import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);
import heroImg from '../assets/about us/hero.webp';
import img1 from '../assets/about us/1.webp';
import img2 from '../assets/about us/2.webp';
import img3 from '../assets/about us/3.webp';
import img4 from '../assets/about us/4.webp';
import img5 from '../assets/about us/5.webp';
import promiseImg1 from '../assets/solution/enterprise/1.webp';
import promiseImg2 from '../assets/solution/enterprise/2.webp';
import promiseImg3 from '../assets/solution/enterprise/3.webp';
import driveImg1 from '../assets/aindri/office.webp';
import driveImg2 from '../assets/solution/secu.webp';
import driveImg3 from '../assets/solution/112.webp';
import driveImg4 from '../assets/solution/building.webp';
import partner1 from '../assets/alliance logo/1.webp';
import partner2 from '../assets/alliance logo/2.webp';
import partner3 from '../assets/alliance logo/3.webp';
import partner4 from '../assets/alliance logo/4.webp';
import partner5 from '../assets/alliance logo/5.webp';
import partner6 from '../assets/alliance logo/6.webp';
import partner7 from '../assets/alliance logo/7.webp';
import partner9 from '../assets/alliance logo/9.webp';
import partner10 from '../assets/alliance logo/10.webp';
import partner11 from '../assets/alliance logo/11.webp';
import partner12 from '../assets/alliance logo/12.webp';
import partner13 from '../assets/alliance logo/13.webp';
import person1 from '../assets/people/1.webp';
import person2 from '../assets/people/2.webp';
import person3 from '../assets/people/3.webp';
import person4 from '../assets/people/4.webp';


const HERO_SUBTITLE_PART1 = 'Building Intelligent Technology for a ';
const HERO_SUBTITLE_PART2 = 'More Secure Future';
const FULL_HERO_SUBTITLE = HERO_SUBTITLE_PART1 + HERO_SUBTITLE_PART2;

const CAPABILITIES = [
  'AI & Intelligent Monitoring',
  'Cybersecurity',
  'Enterprise IT',
  'Cloud Infrastructure',
  'Managed Services',
  'IT Asset Management',
  'Digital Workplace',
  'Compliance & Reporting',
];

const ABOUT_TESTIMONIALS = [
  {
    quote:
      '"Before working with Sentr AI, our plant supervisors were piecing together downtime reports from spreadsheets at the end of every shift. Having live visibility across our assembly lines cut our response time on micro-stoppages in half."',
    name: 'Rahul Mehta',
    role: 'Head of Operations · Precision Auto Components',
    avatar: person1,
  },
  {
    quote:
      '"What made the difference wasn’t just the deployment—it was how thoroughly their engineers audited our identity and endpoint posture first. They caught legacy gaps we’d overlooked for years and fixed them without disrupting daily work."',
    name: 'Ankit Sharma',
    role: 'IT Director · Horizon Financial Services',
    avatar: person2,
  },
  {
    quote:
      '"We used to juggle three separate vendors for cloud infrastructure, security monitoring, and day-to-day IT support. Moving everything under Sentr AI gave our internal team a single point of accountability and far fewer late-night escalations."',
    name: 'Priya Nair',
    role: 'VP of Supply Chain & Technology · Meridian Logistics',
    avatar: person4,
  },
  {
    quote:
      '"Reliability isn’t optional in our environment. Sentr AI’s team structured our network monitoring and backup architecture with clear SLAs, and whenever we need an adjustment, we speak directly to engineers who already know our setup."',
    name: 'Vikram Kulkarni',
    role: 'Director of Infrastructure · Apex Care Hospitals',
    avatar: person3,
  },
];

export const AboutPage: React.FC = () => {
  useScrollAnimation();
  const [displayedLength, setDisplayedLength] = useState(0);
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [visibleItemsCount, setVisibleItemsCount] = useState(0);
  const capabilitiesRef = useRef<HTMLDivElement>(null);
  const testimonialsTrackRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !aboutRef.current) return;

    const ctx = gsap.context(() => {
      const rootEl = aboutRef.current;
      if (!rootEl) return;

      // 1. Hero entrance & scroll parallax
      const heroTitle = rootEl.querySelector('.about-hero__title');
      const heroSub = rootEl.querySelector('.about-hero__subtitle');
      if (heroTitle) {
        gsap.from(heroTitle, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
      if (heroSub) {
        gsap.from(heroSub, {
          y: 16,
          opacity: 0,
          duration: 0.7,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroBg = rootEl.querySelector('.about-hero__bg');
      const heroSection = rootEl.querySelector('.about-hero');
      if (heroBg && heroSection) {
        gsap.to(heroBg, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Who We Are: staggered collage images, cursive quote, and right copy
      const whoImgs = gsap.utils.toArray<HTMLElement>('.about-who-collage img', rootEl);
      if (whoImgs.length > 0) {
        gsap.from(whoImgs, {
          y: 26,
          scale: 0.95,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-who-collage', start: 'top 84%', once: true },
        });
      }
      const whoQuote = rootEl.querySelector('.about-who-quote');
      if (whoQuote) {
        gsap.from(whoQuote, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          delay: 0.2,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-who-quote', start: 'top 88%', once: true },
        });
      }
      const whoText = rootEl.querySelector('.about-who-title');
      if (whoText?.parentElement) {
        gsap.from(whoText.parentElement, {
          x: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-who-grid', start: 'top 82%', once: true },
        });
      }

      // 3. What Drives Us: split content + staggered tall photo cards + CTA micro-interaction
      const drivesContent = rootEl.querySelector('.about-drives-content');
      if (drivesContent) {
        gsap.from(drivesContent, {
          x: -28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-drives-section', start: 'top 84%', once: true },
        });
      }
      const driveCards = gsap.utils.toArray<HTMLElement>('.about-drive-card', rootEl);
      if (driveCards.length > 0) {
        gsap.from(driveCards, {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-drives-cards', start: 'top 85%', once: true },
        });
      }

      // 4. Technology Alliances reveal
      const alliancesSec = rootEl.querySelector('.about-alliances-section');
      if (alliancesSec) {
        gsap.from(alliancesSec, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: alliancesSec, start: 'top 86%', once: true },
        });
      }

      // 5. Our Promise: left text + pills, right 3-image collage
      const promiseContent = rootEl.querySelector('.about-promise-content');
      const promisePills = gsap.utils.toArray<HTMLElement>('.about-promise-pill', rootEl);
      const promiseCards = gsap.utils.toArray<HTMLElement>('.about-promise-collage__card', rootEl);
      if (promiseContent) {
        gsap.from(promiseContent, {
          x: -28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-promise-section', start: 'top 82%', once: true },
        });
      }
      if (promisePills.length > 0) {
        gsap.from(promisePills, {
          y: 14,
          scale: 0.92,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.2,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-promise-section', start: 'top 82%', once: true },
        });
      }
      if (promiseCards.length > 0) {
        gsap.from(promiseCards, {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-promise-collage', start: 'top 84%', once: true },
        });
      }

      // 6. Company Vision: header + 3 cards
      const visionHeader = rootEl.querySelector('.about-vision-header');
      const visionCards = gsap.utils.toArray<HTMLElement>('.about-vision-card', rootEl);
      if (visionHeader) {
        gsap.from(visionHeader, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-vision-section', start: 'top 84%', once: true },
        });
      }
      if (visionCards.length > 0) {
        gsap.from(visionCards, {
          y: 34,
          scale: 0.97,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-vision-grid', start: 'top 84%', once: true },
        });
      }

      // 7. Client Testimonials: header + horizontal sliding cards
      const testHeader = rootEl.querySelector('.about-testimonials-header');
      const testCards = gsap.utils.toArray<HTMLElement>('.about-testimonial-card', rootEl);
      if (testHeader) {
        gsap.from(testHeader, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-testimonials-section', start: 'top 85%', once: true },
        });
      }
      if (testCards.length > 0) {
        gsap.from(testCards, {
          y: 24,
          scale: 0.97,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.about-testimonials-track', start: 'top 86%', once: true },
        });
      }

      // 8. Interactive hover & press micro-interactions on cards and buttons
      const navBtns = gsap.utils.toArray<HTMLElement>('.about-testimonials-nav__btn, .about-drives-cta', rootEl);
      navBtns.forEach((btn) => {
        btn.addEventListener('mouseenter', () => gsap.to(btn, { scale: 1.04, duration: 0.2, ease: 'power2.out' }));
        btn.addEventListener('mouseleave', () => gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power2.out' }));
        btn.addEventListener('mousedown', () => gsap.to(btn, { scale: 0.96, duration: 0.1, ease: 'power2.out' }));
        btn.addEventListener('mouseup', () => gsap.to(btn, { scale: 1.04, duration: 0.15, ease: 'power2.out' }));
      });

      const hoverCards = gsap.utils.toArray<HTMLElement>(
        '.about-drive-card, .about-vision-card, .about-testimonial-card, .about-promise-collage__card',
        rootEl
      );
      hoverCards.forEach((card) => {
        card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration: 0.28, ease: 'power2.out' }));
        card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.32, ease: 'power2.out' }));
      });
    }, aboutRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const scrollTestimonials = (direction: 'prev' | 'next') => {
    const track = testimonialsTrackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.about-testimonial-card');
    const step = card ? card.offsetWidth + 20 : 360;
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Capabilities 1-by-1 reveal observer
  useEffect(() => {
    const el = capabilitiesRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let count = 0;
          const intervalId = window.setInterval(() => {
            count++;
            setVisibleItemsCount(count);
            if (count >= CAPABILITIES.length) {
              window.clearInterval(intervalId);
            }
          }, 140);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let currentLen = 0;
    let timeoutId: number;
    const totalLen = FULL_HERO_SUBTITLE.length;

    const typeNextChar = () => {
      if (currentLen < totalLen) {
        currentLen++;
        setDisplayedLength(currentLen);
        const char = FULL_HERO_SUBTITLE[currentLen - 1];
        const delay = char === '.' ? 180 : char === ',' ? 90 : 28;
        timeoutId = window.setTimeout(typeNextChar, delay);
      } else {
        setIsTypingDone(true);
      }
    };

    timeoutId = window.setTimeout(typeNextChar, 300);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main ref={aboutRef} style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      {/* Hero Section */}
      <section className="about-hero">
        {/* Background Image with Overlay */}
        <div
          className="about-hero__bg"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${heroImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.7)',
          zIndex: 0
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="fade-in-up" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="about-hero__title">
              About Sentr AI
            </h2>
            <h1
              className="about-hero__subtitle"
              aria-label={FULL_HERO_SUBTITLE}
            >
              {displayedLength <= HERO_SUBTITLE_PART1.length ? (
                <>
                  {HERO_SUBTITLE_PART1.slice(0, displayedLength)}
                  <span
                    className={`about-typing-cursor ${isTypingDone ? 'about-typing-cursor--done' : ''}`}
                    aria-hidden="true"
                  />
                </>
              ) : (
                <>
                  {HERO_SUBTITLE_PART1}
                  <br />
                  <span style={{ color: '#60a5fa', fontWeight: 600 }}>
                    {HERO_SUBTITLE_PART2.slice(0, displayedLength - HERO_SUBTITLE_PART1.length)}
                  </span>
                  <span
                    className={`about-typing-cursor ${isTypingDone ? 'about-typing-cursor--done' : ''}`}
                    aria-hidden="true"
                  />
                </>
              )}
            </h1>
          </div>
        </div>
      </section>

      {/* Section 1: Who We Are */}
      <section className="section-y about-who-section">
        <div className="container">
          <div className="about-who-grid">
            
            {/* Left: Image Collage + Cursive Quote */}
            <div className="fade-in-up about-who-media">
              <div className="about-who-collage">
                {/* Dot Pattern */}
                <div className="dot-pattern" style={{ position: 'absolute', top: '-3rem', left: '-3rem', width: '350px', height: '350px', zIndex: 0, opacity: 0.6 }}></div>
                {/* Image 1 (tall) */}
                <img src={img1} alt="Team" style={{ position: 'absolute', top: 0, left: 0, width: '55%', height: '80%', objectFit: 'cover', borderRadius: 'var(--radius-xl)', boxShadow: '0 15px 30px -10px rgba(0,0,0,0.1)', zIndex: 1 }} />
                {/* Image 2 (square) */}
                <img src={img2} alt="Meeting" style={{ position: 'absolute', top: '10%', right: '5%', width: '45%', height: '40%', objectFit: 'cover', borderRadius: 'var(--radius-xl)', boxShadow: '0 15px 30px -10px rgba(0,0,0,0.15)', zIndex: 2 }} />
                {/* Image 3 (wide) */}
                <img src={img3} alt="Office" style={{ position: 'absolute', bottom: '5%', right: 0, width: '65%', height: '40%', objectFit: 'cover', borderRadius: 'var(--radius-xl)', boxShadow: '0 15px 30px -10px rgba(0,0,0,0.2)', zIndex: 3 }} />
              </div>

              <blockquote className="about-who-quote">
                “Acting as a digital sentinel — turning intelligent technology into lasting confidence.”
              </blockquote>
            </div>

            {/* Right: Text */}
            <div className="fade-in-up" style={{ transitionDelay: '0.2s' }}>
              <span className="section-label" style={{ color: '#475569', fontSize: '0.8rem', marginBottom: '0.75rem' }}>ABOUT US</span>
              <h2 className="about-who-title">
                Who We Are: <br/>More Than a <span style={{ color: '#2563eb' }}>Technology Provider</span>
              </h2>
              <p className="about-who-p">
                Sentr AI helps organizations protect, optimize, and transform their technology environments through intelligent monitoring, cybersecurity, enterprise IT, cloud infrastructure, and managed services.
              </p>
              <p className="about-who-p">
                We combine technology expertise with a practical understanding of business operations to build solutions that are secure, scalable, and designed around real-world requirements.
              </p>
              <p className="about-who-p about-who-p--last">
                Our name reflects our philosophy: Sentr AI acts as a digital sentinel, combining artificial intelligence and technical expertise to help organizations protect their digital assets, improve visibility, and operate more effectively.
              </p>
              
              <div
                ref={capabilitiesRef}
                className="about-capabilities-grid"
              >
                {CAPABILITIES.map((item, i) => {
                  const isItemVisible = i < visibleItemsCount;
                  return (
                    <div
                      key={item}
                      className={`about-capability-item ${isItemVisible ? 'about-capability-item--visible' : ''}`}
                    >
                      <div className="about-capability-dot" />
                      <span className="about-capability-text">{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: What Drives Us */}
      <section className="section-y about-drives-section" aria-label="What Drives Us">
        <div className="container">
          <div className="about-drives-layout">
            {/* Left Copy + CTA */}
            <div className="about-drives-content">
              <span className="section-label" style={{ color: '#94a3b8', marginBottom: '0.6rem' }}>
                WHAT DRIVES US
              </span>
              <h2 className="about-drives-title">
                Technology Should Solve{' '}
                <span className="about-drives-title-accent">Real Business Problems</span>
              </h2>
              <p className="about-drives-lead">
                Modern businesses depend on increasingly complex technology environments. Infrastructure, cloud, applications, security, data, and operations are all connected.
              </p>
              <p className="about-drives-lead about-drives-lead--last">
                Our role is to help make that complexity easier to manage. We focus on building solutions that help organizations:
              </p>
              <Link to="/company/contact" className="about-drives-cta">
                Talk to Our Experts
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Right Tall Photo Cards */}
            <div className="about-drives-cards">
              {[
                {
                  title: 'See Clearly',
                  desc: 'Gain better visibility into technology and operations.',
                  image: driveImg1,
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                },
                {
                  title: 'Stay Secure',
                  desc: 'Protect systems, data, identities, and infrastructure.',
                  image: driveImg2,
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  ),
                },
                {
                  title: 'Work Smarter',
                  desc: 'Use automation and intelligent technology to improve efficiency.',
                  image: driveImg3,
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  ),
                },
                {
                  title: 'Scale Confidently',
                  desc: 'Build technology foundations that evolve with business needs.',
                  image: driveImg4,
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 3v18h18" />
                      <path d="m19 9-5 5-4-4-3 3" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <article key={item.title} className="about-drive-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="about-drive-card__img"
                    loading="lazy"
                  />
                  <div className="about-drive-card__overlay">
                    <div className="about-drive-card__icon" aria-hidden="true">
                      {item.icon}
                    </div>
                    <h3 className="about-drive-card__title">{item.title}</h3>
                    <p className="about-drive-card__desc">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Logo Slider */}
      <section className="about-alliances-section">
        <div className="about-alliances-header">
          <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Our Technology Alliances</span>
        </div>
        <div className="logo-slider-container">
          <div className="logo-slider-track">
            {[partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner9, partner10, partner11, partner12, partner13, partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner9, partner10, partner11, partner12, partner13].map((logo, index) => (
              <div key={index} className="logo-slide">
                <img 
                  src={logo} 
                  alt={`Partner ${index + 1}`} 
                  style={logo === partner12 ? { transform: 'scale(1.25)' } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Mission and Vision */}
      <section className="section-y about-vision-section">
        <div className="container">
          <div className="about-vision-header">
            <span className="section-label" style={{ color: '#475569' }}>COMPANY VISION</span>
            <h2 className="about-vision-title">
              Your Success Is Our Top Priority.
            </h2>
          </div>
          
          <div className="about-vision-grid">
            {/* Card 1: Mission */}
            <div className="fade-in-up about-vision-card">
              <div style={{ position: 'relative' }}>
                <img src={img5} alt="Our Mission" className="about-vision-card__img" />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#f97316' }}></div>
              </div>
              <div className="about-vision-card__body">
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem' }}>Our Mission</span>
                <h3 className="about-vision-card__title">
                  Empower Businesses With Intelligent, Secure & Scalable Technology
                </h3>
                <p className="about-vision-card__text">
                  Our mission is to help businesses adopt technology with greater confidence.
                </p>
                <p className="about-vision-card__text" style={{ marginBottom: '1.5rem' }}>
                  We combine AI, cybersecurity, cloud, enterprise IT, and managed services to create solutions that go beyond basic protection and support long-term business growth.
                </p>
                <p style={{ color: '#0f172a', fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.6, marginBottom: '0', fontStyle: 'italic', marginTop: 'auto' }}>
                  "To become a global technology partner for organizations looking to build secure, intelligent, and scalable digital environments."
                </p>
              </div>
            </div>

            {/* Card 2: Vision */}
            <div className="fade-in-up about-vision-card" style={{ transitionDelay: '0.2s' }}>
              <div style={{ position: 'relative' }}>
                <img src={img4} alt="Our Vision" className="about-vision-card__img" />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#f97316' }}></div>
              </div>
              <div className="about-vision-card__body">
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem' }}>Our Vision</span>
                <h3 className="about-vision-card__title">
                  A World Where Innovation and Security Go Hand in Hand
                </h3>
                <p className="about-vision-card__text">
                  We envision a future where organizations can adopt new technologies without compromising security or operational control.
                </p>
                <p className="about-vision-card__text" style={{ marginBottom: '1.5rem' }}>
                  We believe proactive cybersecurity, intelligent monitoring, smart technology management, and continuous improvement should become fundamental parts of modern business.
                </p>
                <p style={{ color: '#0f172a', fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.6, marginBottom: '0', fontStyle: 'italic', marginTop: 'auto' }}>
                  "Make technology more intelligent. Make businesses more secure."
                </p>
              </div>
            </div>

            {/* Card 3: Capabilities */}
            <div className="fade-in-up about-vision-card" style={{ transitionDelay: '0.4s' }}>
              <div style={{ position: 'relative' }}>
                <img src={img3} alt="Capabilities" className="about-vision-card__img" />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#f97316' }}></div>
              </div>
              <div className="about-vision-card__body">
                <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem' }}>Our Core Capabilities</span>
                <h3 className="about-vision-card__title">
                  One Partner. Multiple Technology Capabilities.
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '0', textAlign: 'left', width: '100%', marginTop: 'auto' }}>
                  <div>
                    <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Intelligent Monitoring</span>
                    <span style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>AI-powered vision and real-time monitoring solutions.</span>
                  </div>
                  <div>
                    <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Cybersecurity</span>
                    <span style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>Strengthen cloud, workspace, identity, and access.</span>
                  </div>
                  <div>
                    <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Enterprise IT</span>
                    <span style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>Digital workplace and cloud infrastructure solutions.</span>
                  </div>
                  <div>
                    <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.9rem', display: 'block' }}>Managed Services</span>
                    <span style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 }}>App & data management, compliance, and IT support.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Our Promise */}
      <section className="about-promise-section" aria-label="Our Promise">
        <div className="container">
          <div className="about-promise-grid">
            {/* Left: Text */}
            <div className="about-promise-content fade-in-up">
              <span className="section-label" style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                OUR PROMISE
              </span>
              <h2 className="about-promise-title">
                Our Promise:{' '}
                <span style={{ color: '#60a5fa' }}>Intelligent Solutions. Proven Results.</span>
              </h2>
              <p className="about-promise-text">
                At Sentr AI, we deliver more than just a service—we deliver confidence. Our methodology integrates intelligent automation and the profound expertise of our team to provide a clear, results-driven path to digital resilience. We are committed to an unwavering partnership with your business, ensuring every solution we implement contributes directly to your security, efficiency, and long-term success.
              </p>
              <div className="about-promise-pillars">
                <span className="about-promise-pill">
                  <span className="about-promise-pill-dot" />
                  Security
                </span>
                <span className="about-promise-pill">
                  <span className="about-promise-pill-dot" />
                  Efficiency
                </span>
                <span className="about-promise-pill">
                  <span className="about-promise-pill-dot" />
                  Long-Term Success
                </span>
              </div>
            </div>

            {/* Right: Image Collage */}
            <div className="about-promise-collage fade-in-up" style={{ transitionDelay: '0.15s' }}>
              <div className="dot-pattern about-promise-collage__dots" aria-hidden="true" />
              <div className="about-promise-collage__card about-promise-collage__card--tall">
                <img
                  src={promiseImg1}
                  alt="Intelligent automation and enterprise operations"
                  className="about-promise-collage__img"
                  loading="lazy"
                />
              </div>
              <div className="about-promise-collage__card">
                <img
                  src={promiseImg2}
                  alt="Digital resilience and security engineering"
                  className="about-promise-collage__img"
                  loading="lazy"
                />
              </div>
              <div className="about-promise-collage__card">
                <img
                  src={promiseImg3}
                  alt="Dedicated technology partnership"
                  className="about-promise-collage__img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Client Testimonials */}
      <section className="about-testimonials-section" aria-label="Client Testimonials">
        <div className="container">
          <div className="about-testimonials-header fade-in-up">
            <div className="about-testimonials-header__text">
              <span className="section-label" style={{ color: '#475569', marginBottom: '0.4rem' }}>CLIENT TESTIMONIALS</span>
              <h2 className="about-testimonials-title">
                Trusted by Teams Who Rely on <span style={{ color: '#2563eb' }}>Reliability</span>
              </h2>
              <p className="about-testimonials-sub">
                Hear directly from operations, IT, and security leaders working with Sentr AI.
              </p>
            </div>
            <div className="about-testimonials-nav">
              <button
                type="button"
                className="about-testimonials-nav__btn"
                onClick={() => scrollTestimonials('prev')}
                aria-label="Previous testimonials"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                className="about-testimonials-nav__btn"
                onClick={() => scrollTestimonials('next')}
                aria-label="Next testimonials"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div ref={testimonialsTrackRef} className="about-testimonials-track">
            {ABOUT_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="about-testimonial-card"
              >
                <div>
                  <div className="about-testimonial-stars" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, sIdx) => (
                      <svg
                        key={sIdx}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="about-testimonial-quote">{item.quote}</p>
                </div>

                <div className="about-testimonial-author">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="about-testimonial-avatar"
                    loading="lazy"
                  />
                  <div>
                    <div className="about-testimonial-name">{item.name}</div>
                    <div className="about-testimonial-role">{item.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
