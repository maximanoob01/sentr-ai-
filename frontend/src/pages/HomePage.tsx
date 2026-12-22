import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from '../components/home/Hero';

gsap.registerPlugin(ScrollTrigger);
import { AindriIntro } from '../components/home/AindriIntro';
import { MagazineFeature } from '../components/home/MagazineFeature';
import { IndustriesShowcase } from '../components/home/IndustriesShowcase';
import { HowAindriWorks } from '../components/home/HowAindriWorks';
import { SecondaryServices } from '../components/home/SecondaryServices';
import { FinalCTA } from '../components/home/FinalCTA';
import { BlogSection } from '../components/home/BlogSection';
import { Partnerships } from '../components/home/Partnerships';
import { Testimonials } from '../components/home/Testimonials';
import './HomePage.css';

import whyImg1 from '../assets/why us/1.webp';
import whyImg2 from '../assets/why us/2.webp';
import whyImg4 from '../assets/why us/4.webp';
import whyImg5 from '../assets/why us/5.webp';

// Inline Why Sentr AI section
const WhySentrAI: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      num: '01',
      tag: 'Engineering',
      title: 'Dedicated Engineering Team',
      desc: 'Work with experienced technology professionals who understand your business requirements and build solutions around your operational needs—not one-size-fits-all packages.',
      image: whyImg1,
      color: '#0ea5e9' // sky blue
    },
    {
      num: '02',
      tag: 'Support',
      title: 'Direct, Responsive Support',
      desc: 'Get direct access to the people responsible for your technology environment. We focus on clear communication, faster issue resolution, and dependable ongoing support.',
      image: whyImg2,
      color: '#10b981' // emerald green
    },
    {
      num: '03',
      tag: 'Security',
      title: '24/7 Cybersecurity Monitoring',
      desc: 'Protect your digital environment with continuous security monitoring, threat detection, and timely response designed to help reduce exposure to evolving cyber risks.',
      image: whyImg4,
      color: '#ef4444' // red
    },
    {
      num: '04',
      tag: 'Consulting',
      title: 'vCISO Consulting',
      desc: 'Access strategic cybersecurity leadership without the cost of a full-time Chief Information Security Officer. Our vCISO consulting helps strengthen security planning, governance, risk management, and compliance readiness.',
      image: whyImg5,
      color: '#8b5cf6' // purple
    },
  ];

  return (
    <section className="why-sentrai">
      <div className="container">
        <div className="why-sentrai__header fade-in-up">
          <div className="why-sentrai__header-text">
            <span className="section-label">Why Choose Us.</span>
            <h2 className="why-sentrai__heading">
              Technology That Understands<br />Your Business
            </h2>
          </div>
          <div className="why-sentrai__header-action">
            <div className="why-sentrai__header-dots" aria-hidden="true"></div>
            <Link to="/company/contact" className="why-sentrai__header-btn">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="why-sentrai__track-container fade-in-up" style={{ transitionDelay: '0.1s' }}>
          <div
            ref={trackRef}
            className={`why-sentrai__track${inView ? ' why-sentrai__track--drop' : ''}`}
          >
            {pillars.map((p) => (
              <div key={p.num} className="why-sentrai__card">
                <div className="why-sentrai__card-img-wrap">
                  <img src={p.image} alt={p.title} className="why-sentrai__card-img" />
                  <div className="why-sentrai__card-img-overlay"></div>
                  <div className="why-sentrai__card-img-content">
                    <span 
                      className="why-sentrai__card-tag"
                      style={{ backgroundColor: p.color }}
                    >
                      {p.tag}
                    </span>
                    <h3 className="why-sentrai__card-title">{p.title}</h3>
                  </div>
                </div>
                <div className="why-sentrai__card-content">
                  <p className="why-sentrai__card-desc">{p.desc}</p>
                  <div className="why-sentrai__card-actions">
                    <Link to="/company/contact" className="why-sentrai__card-btn">
                      Talk to Our Experts
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Marquee banner (inspired by reference — "Innovate + Inspire + Create" style)
const MarqueeBanner: React.FC = () => {
  const text = ['Monitor · Analyse · Optimise', 'AI-Powered Vision', 'Industrial Intelligence', 'Real-Time Insights', 'Connect Everything'];
  const doubled = [...text, ...text, ...text];

  return (
    <div className="marquee-banner" aria-hidden="true">
      <div className="marquee-banner__track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-banner__item">
            {item}
            <span className="marquee-banner__sep">+</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// Experience Stats (Floating Box)
const ExperienceStats: React.FC = () => (
  <div className="experience-stats-wrapper" style={{ position: 'relative', width: '100%', zIndex: 10, height: 0 }}>
    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', width: '100%' }}>
      <div className="container">
        <div className="experience-stats">
          <div className="experience-stats__item">
            <span className="experience-stats__icon">01</span>
            <div className="experience-stats__text">
              <strong>24/7/365</strong>
              <span>Cybersecurity Operations</span>
            </div>
          </div>
          <div className="experience-stats__divider" />
          <div className="experience-stats__item">
            <span className="experience-stats__icon">02</span>
            <div className="experience-stats__text">
              <strong>50+</strong>
              <span>Technology Services</span>
            </div>
          </div>
          <div className="experience-stats__divider" />
          <div className="experience-stats__item">
            <span className="experience-stats__icon">03</span>
            <div className="experience-stats__text">
              <strong>100s</strong>
              <span>Clients Supported</span>
            </div>
          </div>
          <div className="experience-stats__divider" />
          <div className="experience-stats__item">
            <span className="experience-stats__icon">04</span>
            <div className="experience-stats__text">
              <strong>Multi-Cloud</strong>
              <span>Enterprise Expertise</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);



export const HomePage: React.FC = () => {
  const homeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !homeRef.current) return;

    const ctx = gsap.context(() => {
      const rootEl = homeRef.current;
      if (!rootEl) return;

      // 1. Above-the-fold Hero entrance + Lenis scroll parallax
      const heroItems = gsap.utils.toArray<HTMLElement>(
        '.hero__dots, .hero__headline-new, .hero__sub-new, .hero__btn-primary, .hero__trust-badge',
        rootEl
      );
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroBg = rootEl.querySelector('.hero__bg');
      const heroSection = rootEl.querySelector('.hero');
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

      // 2. Aindri Intro split entrance + buttons
      const aindriContent = rootEl.querySelector('.aindri-hero__content-col');
      const aindriVideo = rootEl.querySelector('.aindri-hero__video-col');
      if (aindriContent) {
        gsap.from(aindriContent, {
          x: -32,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.aindri-hero', start: 'top 82%', once: true },
        });
      }
      if (aindriVideo) {
        gsap.from(aindriVideo, {
          y: 30,
          scale: 0.96,
          opacity: 0,
          duration: 0.8,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.aindri-hero', start: 'top 82%', once: true },
        });
      }

      // 3. Magazine Feature split reveal + floating card scrub
      const magText = rootEl.querySelector('.magazine-feature__text-col');
      const magImg = rootEl.querySelector('.magazine-feature__image-col');
      const magFloat = rootEl.querySelector('.magazine-feature__floating-card');
      if (magText) {
        gsap.from(magText, {
          x: -28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.magazine-feature', start: 'top 82%', once: true },
        });
      }
      if (magImg) {
        gsap.from(magImg, {
          x: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.magazine-feature', start: 'top 82%', once: true },
        });
      }
      if (magFloat) {
        gsap.to(magFloat, {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.magazine-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // 4. How Aindri Works split + staggered step cards
      const howContent = rootEl.querySelector('.how-works__content-col');
      const howCards = gsap.utils.toArray<HTMLElement>('.how-works__card', rootEl);
      if (howContent) {
        gsap.from(howContent, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.how-works', start: 'top 82%', once: true },
        });
      }
      if (howCards.length > 0) {
        gsap.from(howCards, {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.how-works__grid-col', start: 'top 84%', once: true },
        });
      }

      // 5. Marquee scroll-linked horizontal shift
      const marqueeTrack = rootEl.querySelector('.marquee-banner__track');
      const marqueeBanner = rootEl.querySelector('.marquee-banner');
      if (marqueeTrack && marqueeBanner) {
        gsap.to(marqueeTrack, {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeBanner,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // 6. Why Sentr AI header + staggered pillar cards
      const whyHeader = rootEl.querySelector('.why-sentrai__header');
      const whyCards = gsap.utils.toArray<HTMLElement>('.why-sentrai__card', rootEl);
      if (whyHeader) {
        gsap.from(whyHeader, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.why-sentrai', start: 'top 84%', once: true },
        });
      }
      if (whyCards.length > 0) {
        gsap.from(whyCards, {
          y: 34,
          opacity: 0,
          scale: 0.97,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.why-sentrai__track', start: 'top 84%', once: true },
        });
      }

      // 7. Secondary Services split + foreground image float
      const secHeader = rootEl.querySelector('.secondary-services__header');
      const secVisual = rootEl.querySelector('.secondary-services__visual');
      const secContent = rootEl.querySelector('.secondary-services__content');
      const secFg = rootEl.querySelector('.secondary-services__img-fg');
      if (secHeader) {
        gsap.from(secHeader, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.secondary-services', start: 'top 84%', once: true },
        });
      }
      if (secVisual) {
        gsap.from(secVisual, {
          x: -28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.secondary-services__grid', start: 'top 84%', once: true },
        });
      }
      if (secContent) {
        gsap.from(secContent, {
          x: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.secondary-services__grid', start: 'top 84%', once: true },
        });
      }
      if (secFg) {
        gsap.to(secFg, {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.secondary-services',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // 8. Experience Stats staggered pop-in
      const statItems = gsap.utils.toArray<HTMLElement>('.experience-stats__item', rootEl);
      if (statItems.length > 0) {
        gsap.from(statItems, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.experience-stats', start: 'top 90%', once: true },
        });
      }

      // 9. Blog Section header + staggered blog cards
      const blogHeader = rootEl.querySelector('.blog-section__header');
      const blogCards = gsap.utils.toArray<HTMLElement>('.blog-card', rootEl);
      if (blogHeader) {
        gsap.from(blogHeader, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.blog-section', start: 'top 84%', once: true },
        });
      }
      if (blogCards.length > 0) {
        gsap.from(blogCards, {
          y: 30,
          scale: 0.97,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.blog-section__track', start: 'top 85%', once: true },
        });
      }

      // 10. Partnerships header + staggered partner cards
      const partnerHeader = rootEl.querySelector('.partnerships__header');
      const partnerCards = gsap.utils.toArray<HTMLElement>('.partnerships__card', rootEl);
      if (partnerHeader) {
        gsap.from(partnerHeader, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.partnerships-section', start: 'top 85%', once: true },
        });
      }
      if (partnerCards.length > 0) {
        gsap.from(partnerCards, {
          y: 20,
          scale: 0.95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.partnerships__grid', start: 'top 86%', once: true },
        });
      }

      // 11. Testimonials split reveal
      const testHeader = rootEl.querySelector('.testimonials__header');
      const testImg = rootEl.querySelector('.testimonials__image-wrap');
      const testQuote = rootEl.querySelector('.testimonials__quote-card');
      if (testHeader) {
        gsap.from(testHeader, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.testimonials-section', start: 'top 85%', once: true },
        });
      }
      if (testImg) {
        gsap.from(testImg, {
          x: -24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.testimonials__content', start: 'top 85%', once: true },
        });
      }
      if (testQuote) {
        gsap.from(testQuote, {
          x: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.testimonials__content', start: 'top 85%', once: true },
        });
      }

      // 12. Final CTA card & buttons
      const ctaWrap = rootEl.querySelector('.final-cta__wrapper');
      const ctaBtns = gsap.utils.toArray<HTMLElement>(
        '.final-cta__btn-primary, .final-cta__btn-secondary',
        rootEl
      );
      if (ctaWrap) {
        gsap.from(ctaWrap, {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.final-cta', start: 'top 86%', once: true },
        });
      }
      if (ctaBtns.length > 0) {
        gsap.from(ctaBtns, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          delay: 0.15,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.final-cta', start: 'top 86%', once: true },
        });
      }

      // 13. Interactive GSAP hover & press micro-interactions on Home Page buttons
      const interactiveBtns = gsap.utils.toArray<HTMLElement>(
        '.hero__btn-primary, .aindri-hero__btn, .magazine-feature__btn, .how-works__btn, .why-sentrai__header-btn, .why-sentrai__card-btn, .secondary-services__btn, .blog-section__btn, .testimonials__review-btn, .testimonials__btn, .final-cta__btn-primary, .final-cta__btn-secondary',
        rootEl
      );

      interactiveBtns.forEach((btn) => {
        const onEnter = () => gsap.to(btn, { scale: 1.035, duration: 0.22, ease: 'power2.out' });
        const onLeave = () => gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' });
        const onDown = () => gsap.to(btn, { scale: 0.97, duration: 0.1, ease: 'power2.out' });
        const onUp = () => gsap.to(btn, { scale: 1.035, duration: 0.15, ease: 'power2.out' });

        btn.addEventListener('mouseenter', onEnter);
        btn.addEventListener('mouseleave', onLeave);
        btn.addEventListener('mousedown', onDown);
        btn.addEventListener('mouseup', onUp);
      });

      // 14. Smooth GSAP hover lift on Home Page cards
      const interactiveCards = gsap.utils.toArray<HTMLElement>(
        '.how-works__card, .why-sentrai__card, .blog-card, .partnerships__card',
        rootEl
      );
      interactiveCards.forEach((card) => {
        const onEnter = () => gsap.to(card, { y: -6, duration: 0.28, ease: 'power2.out' });
        const onLeave = () => gsap.to(card, { y: 0, duration: 0.32, ease: 'power2.out' });
        card.addEventListener('mouseenter', onEnter);
        card.addEventListener('mouseleave', onLeave);
      });
    }, homeRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main ref={homeRef}>
      <Hero />
      <AindriIntro />
      <MagazineFeature />
      <IndustriesShowcase />
      <HowAindriWorks />
      <MarqueeBanner />
      <WhySentrAI />
      <SecondaryServices />
      <ExperienceStats />
      <BlogSection />
      <Partnerships />
      <Testimonials />
      <FinalCTA />
    </main>
  );
};
