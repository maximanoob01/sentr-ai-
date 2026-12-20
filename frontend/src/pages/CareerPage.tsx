import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';
import { apiUrl } from '../utils/api';
import {
  TurnstileWidget,
  getTurnstileSiteKey,
  type TurnstileWidgetHandle,
} from '../components/TurnstileWidget';

gsap.registerPlugin(ScrollTrigger);
import careerHero from '../assets/career/hero.webp';
import legalHero from '../assets/LEGAL/hero.webp';
import careerAb from '../assets/career/ab.webp';
import careerAba from '../assets/career/aba.webp';
import careerAbb from '../assets/career/abb.webp';
import careerHandshake from '../assets/career/handshake.webp';
import careerOwner from '../assets/career/owner.webp';
import careerTt from '../assets/career/tt.webp';
import logo from '../assets/logo.webp';
import './CareerPage.css';

// ─── Types ───────────────────────────────────────────────────────────────────
interface JobPosition {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  createdAt?: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

const openPositions: JobPosition[] = [
  {
    id: 'se-001',
    slug: 'software-engineer',
    title: 'Software Engineer',
    department: 'Engineering',
    location: 'Noida / Hybrid',
    experience: '0–2 Years',
    type: 'Full-Time',
    description: "We're looking for a motivated software engineer to contribute to the development and improvement of Sentr AI's technology solutions.",
    responsibilities: [
      'Develop and maintain software applications',
      'Work with engineering teams on new features',
      'Debug and troubleshoot technical issues',
      'Write clean and maintainable code',
      'Participate in testing and deployment',
      'Collaborate with other teams',
    ],
    requirements: [
      'Strong programming fundamentals',
      'Knowledge of relevant development technologies',
      'Good problem-solving skills',
      'Ability to work collaboratively',
      'Willingness to learn',
    ],
  },
];

const whyJoinItems = [
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a5 5 0 0 1 5 5c0 2.76-2.24 5-5 5S7 9.76 7 7a5 5 0 0 1 5-5z"/><path d="M2 22c0-4.97 4.03-9 9-9h2c4.97 0 9 4.03 9 9"/><circle cx="18" cy="8" r="3"/><path d="m21 11-1.5-1.5"/></svg>,
    title: 'AI & Intelligent Technology',
    desc: 'Work with artificial intelligence, computer vision, automation, and intelligent monitoring technologies.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Cybersecurity',
    desc: 'Contribute to solutions designed to help organizations protect their systems, infrastructure, applications, and data.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 7h.01M11 7h6"/></svg>,
    title: 'Enterprise Technology',
    desc: 'Work across enterprise IT, cloud infrastructure, digital workplace solutions, IT asset management, and managed services.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    title: 'Real-World Projects',
    desc: 'Get exposure to practical business requirements and technology implementations rather than purely theoretical projects.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    title: 'Continuous Learning',
    desc: 'Technology changes quickly. We encourage curiosity, experimentation, knowledge sharing, and continuous improvement.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    title: 'Grow With the Team',
    desc: 'Take ownership, work alongside experienced professionals, and develop your technical and professional skills over time.',
  },
];




// hiringAreas unused for now
// ─── Form State ───────────────────────────────────────────────────────────────
interface FormData {
  fullName: string;
  email: string;
  phone: string;
  currentRole: string;
  experience: string;
  areaOfInterest: string;
  workLocation: string[];
  linkedin: string;
  portfolio: string;
  resume: File | null;
  coverLetter: string;
  consent: boolean;
}

const defaultForm: FormData = {
  fullName: '', email: '', phone: '', currentRole: '',
  experience: '', areaOfInterest: '', workLocation: [],
  linkedin: '', portfolio: '', resume: null, coverLetter: '', consent: false,
};

// ─── Main Component ────────────────────────────────────────────────────────────
export const CareerPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  const [form, setForm] = useState<FormData>(defaultForm);
  const [jobsList, setJobsList] = useState<JobPosition[]>(openPositions);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const introRef = useRef<HTMLElement>(null);
  const [introInView, setIntroInView] = useState(false);
  const whyRef = useRef<HTMLDivElement>(null);
  const [whyInView, setWhyInView] = useState(false);
  const lifestyleRef = useRef<HTMLDivElement>(null);
  const [lifestyleInView, setLifestyleInView] = useState(false);
  const openingsHeaderRef = useRef<HTMLDivElement>(null);
  const [openingsHeaderInView, setOpeningsHeaderInView] = useState(false);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIntroInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIntroInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = whyRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setWhyInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWhyInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = lifestyleRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setLifestyleInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLifestyleInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = openingsHeaderRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setOpeningsHeaderInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setOpeningsHeaderInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const [shareModalJob, setShareModalJob] = useState<JobPosition | null>(null);
  const [copiedJobSlug, setCopiedJobSlug] = useState<string | null>(null);
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'title-asc' | 'exp-asc' | 'exp-desc'>('recommended');
  const [currentStep, setCurrentStep] = useState(1);

  // Fetch published jobs from backend and merge with fallback openings
  useEffect(() => {
    const parseLines = (text: string): string[] =>
      text
        .split(/\r?\n/)
        .map((line) => line.replace(/^[-•*\d.)\s]+/, '').trim())
        .filter(Boolean);

    fetch(apiUrl('/api/jobs/'))
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return;
        const apiJobs: JobPosition[] = data.map((j: any) => ({
          id: `job-${j.id}`,
          slug: j.slug || String(j.title || `job-${j.id}`).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
          title: j.title || 'Open Position',
          department: j.department || 'General',
          location: j.work_mode && !String(j.location || '').includes(j.work_mode)
            ? `${j.location} / ${j.work_mode}`
            : (j.location || 'Noida / Hybrid'),
          experience: j.experience_required || '0–2 Years',
          type: j.employment_type || 'Full-Time',
          createdAt: j.created_at,
          description: j.description || '',
          responsibilities: parseLines(j.responsibilities || ''),
          requirements: parseLines(j.requirements || ''),
        }));
        const apiTitles = new Set(apiJobs.map((j) => j.title.toLowerCase()));
        const remainingStatic = openPositions.filter((j) => !apiTitles.has(j.title.toLowerCase()));
        setJobsList([...apiJobs, ...remainingStatic]);
      })
      .catch((err) => {
        console.error('Failed to load published jobs:', err);
      });
  }, []);

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(jobsList.map((j) => j.department)))],
    [jobsList]
  );
  const locations = useMemo(
    () => ['All', ...Array.from(new Set(jobsList.map((j) => j.location)))],
    [jobsList]
  );
  const jobTypes = useMemo(
    () => ['All', ...Array.from(new Set(jobsList.map((j) => j.type)))],
    [jobsList]
  );

  const parseMinExperience = (exp: string): number => {
    const match = exp.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };

  const filteredPositions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = jobsList.filter((job) => {
      if (selectedDept !== 'All' && job.department !== selectedDept) return false;
      if (selectedLocation !== 'All' && job.location !== selectedLocation) return false;
      if (selectedType !== 'All' && job.type !== selectedType) return false;
      if (q) {
        const haystack = [
          job.title,
          job.department,
          job.location,
          job.type,
          job.description,
          ...job.responsibilities,
          ...job.requirements,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'title-asc') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'exp-asc') {
      return [...list].sort((a, b) => parseMinExperience(a.experience) - parseMinExperience(b.experience));
    }
    if (sortBy === 'exp-desc') {
      return [...list].sort((a, b) => parseMinExperience(b.experience) - parseMinExperience(a.experience));
    }
    return list;
  }, [jobsList, searchQuery, selectedDept, selectedLocation, selectedType, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedDept !== 'All' ||
    selectedLocation !== 'All' ||
    selectedType !== 'All' ||
    sortBy !== 'recommended';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDept('All');
    setSelectedLocation('All');
    setSelectedType('All');
    setSortBy('recommended');
  };
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  const openModal = (job?: JobPosition) => {
    setSelectedJob(job || null);
    setForm(defaultForm);
    setSubmitted(false);
    setSubmitError('');
    setCurrentStep(1);
    turnstileRef.current?.reset();
    setTurnstileToken('');
    setModalOpen(true);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = ''; };
  }, [modalOpen]);

  // Lenis-synced GSAP ScrollTrigger animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const rootEl = pageRef.current;
      if (!rootEl) return;

      // 1. Hero entrance + Lenis scrub parallax
      const heroItems = gsap.utils.toArray<HTMLElement>(
        '.career-hero__title, .career-hero__subtitle, .career-hero__cta',
        rootEl
      );
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const heroBg = rootEl.querySelector('.career-hero__bg');
      const heroSection = rootEl.querySelector('.career-hero');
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

      // 2. Staggered section & card animations
      const animateGroup = (triggerSelector: string, itemSelector: string, yOffset = 28) => {
        const triggerEl = rootEl.querySelector(triggerSelector);
        const items = gsap.utils.toArray<HTMLElement>(itemSelector, rootEl);
        if (triggerEl && items.length > 0) {
          gsap.from(items, {
            y: yOffset,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 84%',
              once: true,
            },
          });
        }
      };

      animateGroup('.career-intro', '.career-intro__inner > *');
      animateGroup('.career-why', '.career-why-card');
      animateGroup('.career-lifestyle-section', '.career-lifestyle-card');
      animateGroup('.career-openings-section', '.career-openings-toolbar, .career-job-card, .career-no-role', 22);
    }, pageRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  // Open & scroll to shared job when ?job=<slug> is present in URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const jobSlug = params.get('job');
    if (!jobSlug) return;
    const match = jobsList.find((j) => j.slug.toLowerCase() === jobSlug.toLowerCase());
    if (!match) return;

    setExpandedJob(match.id);
    const t = setTimeout(() => {
      const el = document.getElementById(`job-${match.slug}`);
      if (el) {
        if (lenis) {
          lenis.scrollTo(el, { duration: 1.0, offset: -95 });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 180);
    return () => clearTimeout(t);
  }, [location.search, jobsList, lenis]);

  const getJobShareUrl = (slug: string) =>
    `${window.location.origin}/company/careers?job=${encodeURIComponent(slug)}`;

  const formatTimeAgo = (isoDate?: string): string => {
    if (!isoDate) return 'Posted recently';
    const diffMs = Date.now() - new Date(isoDate).getTime();
    if (Number.isNaN(diffMs) || diffMs < 0) return 'Posted just now';
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Posted just now';
    if (mins < 60) return `Posted ${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `Posted ${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `Posted ${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return `Posted ${weeks}w ago`;
    const months = Math.floor(days / 30);
    return `Posted ${months}mo ago`;
  };

  const handleOpenShareModal = (e: React.MouseEvent, job: JobPosition) => {
    e.stopPropagation();
    setShareModalJob(job);
  };

  const handleCopyJobLink = async (job: JobPosition) => {
    const url = getJobShareUrl(job.slug);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopiedJobSlug(job.slug);
    window.setTimeout(() => {
      setCopiedJobSlug((prev) => (prev === job.slug ? null : prev));
    }, 2200);
  };

  const handleBackdrop = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) setModalOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      if (name === 'workLocation') {
        setForm(prev => ({ ...prev, workLocation: checked ? [...prev.workLocation, value] : prev.workLocation.filter(l => l !== value) }));
      } else {
        setForm(prev => ({ ...prev, [name]: checked }));
      }
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, resume: e.target.files?.[0] || null }));
  };

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setSubmitError('Please provide your full name, email address, and phone number.');
      return;
    }

    if (getTurnstileSiteKey() && !turnstileToken) {
      setSubmitError('Please complete the security verification before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const positionTitle = selectedJob
      ? selectedJob.title
      : form.areaOfInterest || 'General Application';

    try {
      const payload = new FormData();
      payload.append('full_name', form.fullName.trim());
      payload.append('email', form.email.trim());
      payload.append('phone', form.phone.trim());
      payload.append('position', positionTitle);
      payload.append('current_role', form.currentRole.trim());
      payload.append('experience', form.experience);
      payload.append('area_of_interest', form.areaOfInterest);
      payload.append('work_location', form.workLocation.join(', '));
      payload.append('linkedin', form.linkedin.trim());
      payload.append('portfolio', form.portfolio.trim());
      payload.append('cover_letter', form.coverLetter.trim());
      if (form.resume) {
        payload.append('resume', form.resume);
      }
      if (turnstileToken) {
        payload.append('cf-turnstile-response', turnstileToken);
      }

      const res = await fetch(apiUrl('/api/careers/apply/'), {
        method: 'POST',
        body: payload,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit application. Please try again.');
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
      turnstileRef.current?.reset();
      setTurnstileToken('');
    }
  };

  return (
    <main className="career-page" ref={pageRef}>
      {/* HERO */}
      <section className="career-hero">
        <img src={careerHero} alt="Careers at Sentr AI" className="career-hero__bg" />
        <div className="career-hero__overlay" />
        <div className="career-hero__content">
          <h1 className="career-hero__title">Careers</h1>
          <p className="career-hero__subtitle">Join Our Team &amp; Build Technology That Makes a Difference</p>
          <div className="career-hero__cta">
            <a
              href="#open-positions"
              className="career-btn career-btn--primary"
              onClick={(e) => {
                if (lenis) {
                  e.preventDefault();
                  lenis.scrollTo('#open-positions', { duration: 1.15, offset: -70 });
                }
              }}
            >
              View Open Positions
            </a>
            <button className="career-btn career-btn--outline" onClick={() => openModal()}>
              Submit Your Resume
            </button>
          </div>
        </div>
      </section>

      {/* INTRO BAND */}
      <section
        ref={introRef}
        className={`career-intro ${introInView ? 'career-intro--drop' : ''}`}
      >
        {/* dotted pattern top-right */}
        <div className="career-intro__dots" aria-hidden="true" />
        <div className="container career-intro__inner">
          {/* LEFT — text */}
          <div className="career-intro__text">
            <span className="career-label">About Sentr AI</span>
            <p className="career-intro__desc">
              At Sentr AI, we build intelligent, secure, and scalable technology solutions for modern businesses. From AI-powered intelligent monitoring and computer vision to cybersecurity, cloud infrastructure, and managed services — our work sits at the intersection of technology, security, and real-world business challenges.
            </p>
            <p className="career-intro__sub">
              We're looking for curious, driven people who want to learn, build, solve problems, and grow with us.
            </p>
          </div>
          {/* RIGHT — image */}
          <div className="career-intro__image-wrap">
            <img src={legalHero} alt="Team at Sentr AI" className="career-intro__image" />
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="career-why">
        {/* Background image with overlay */}
        <img src={careerAb} alt="" className="career-why__bg" aria-hidden="true" />
        <div className="career-why__overlay" />
        <div className="container career-why__inner">
          {/* Header */}
          <div className="career-why__header">
            <span className="career-label career-label--light">Why Join Sentr AI</span>
            <p className="career-why__desc">
              At Sentr AI, you won't just be working on isolated tasks. You'll have the opportunity to contribute to solutions designed to solve real operational and technology challenges for businesses.
            </p>
            <div className="career-why__swipe-hint" aria-hidden="true">
              Swipe to explore &rarr;
            </div>
          </div>
          {/* Cards grid */}
          <div
            ref={whyRef}
            className={`career-why__grid ${whyInView ? 'career-why__grid--drop' : ''}`}
          >
            {whyJoinItems.map((item, i) => (
              <div
                key={i}
                className="career-why-card"
                style={{ '--why-idx': i } as React.CSSProperties}
              >
                <div className="career-why-card__icon">{item.icon}</div>
                <h3 className="career-why-card__title">{item.title}</h3>
                <p className="career-why-card__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIFE AT SENTR AI (Lifestyle Grid) */}
      <section className="career-section career-section--light career-lifestyle-section">
        <div className="container">
          
          <div className="career-lifestyle-header">
            <h2>Life at Sentr AI.</h2>
            <p>
              We believe good technology comes from people who are willing to ask questions, explore new ideas, and take ownership of their work.
            </p>
          </div>

          <div
            ref={lifestyleRef}
            className={`career-lifestyle-grid ${lifestyleInView ? 'career-lifestyle-grid--reveal' : ''}`}
          >
            {/* Card 1: Wide Top Left */}
            <div className="career-lifestyle-card card-1">
              <img src={careerHandshake} alt="Culture" className="career-lifestyle-card__bg" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">CULTURE</span>
                <h3 className="career-lifestyle-card__title">Learn. Build.<br/>Collaborate. Grow.</h3>
              </div>
            </div>

            {/* Card 2: Tall Bottom Left 1 */}
            <div className="career-lifestyle-card card-2">
              <img src={careerAba} alt="Mindset" className="career-lifestyle-card__bg" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">MINDSET</span>
                <h3 className="career-lifestyle-card__title">Curiosity &<br/>Experimentation</h3>
              </div>
            </div>

            {/* Card 3: Tall Bottom Left 2 */}
            <div className="career-lifestyle-card card-3">
              <img src={careerTt} alt="Teamwork" className="career-lifestyle-card__bg" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">TEAMWORK</span>
                <h3 className="career-lifestyle-card__title">Collaboration<br/>Across Teams</h3>
              </div>
            </div>

            {/* Card 4: Tall Top Right 1 */}
            <div className="career-lifestyle-card card-4">
              <img src={careerOwner} alt="Ownership" className="career-lifestyle-card__bg" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">OWNERSHIP</span>
                <h3 className="career-lifestyle-card__title">Accountability &<br/>Problem Solving</h3>
              </div>
            </div>

            {/* Card 5: Tall Top Right 2 */}
            <div className="career-lifestyle-card card-5">
              <img src={careerAbb} alt="Growth" className="career-lifestyle-card__bg" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">GROWTH</span>
                <h3 className="career-lifestyle-card__title">Continuous<br/>Professional Growth</h3>
              </div>
            </div>

            {/* Card 6: Wide Bottom Right */}
            <div className="career-lifestyle-card card-6">
              <div className="career-lifestyle-card__bg gradient-blue" />
              <div className="career-lifestyle-card__overlay" />
              <div className="career-lifestyle-card__content">
                <span className="career-lifestyle-card__tag">IMPACT</span>
                <h3 className="career-lifestyle-card__title">Make an impact whether you're starting out or bringing years of experience.</h3>
                <Link to="/company/contact" className="career-lifestyle-card__cta">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* OPEN POSITIONS */}
      <section id="open-positions" className="career-section career-section--light career-openings-section">
        <div className="container">
          <div
            ref={openingsHeaderRef}
            className={`career-openings-top ${openingsHeaderInView ? 'career-openings-top--drop' : ''}`}
          >
            <div className="career-section__header career-openings-header">
              <span className="career-label">Current Open Positions</span>
              <h2 className="career-section__title">Find Your Next Opportunity.</h2>
              <p className="career-section__desc">Explore our current openings and find a role that matches your skills, experience, and interests.</p>
            </div>
            <div className="career-openings-count" aria-live="polite">
              Showing <strong>{filteredPositions.length}</strong> of <strong>{jobsList.length}</strong> {jobsList.length === 1 ? 'Role' : 'Roles'}
            </div>
          </div>

          {/* Filter & Sort Toolbar */}
          <div className="career-openings-toolbar" role="region" aria-label="Filter and sort open positions">
            <div className="career-openings-toolbar__top">
              <div className="career-search-box">
                <svg className="career-search-box__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="search"
                  className="career-search-box__input"
                  placeholder="Search roles, skills, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search open positions"
                />
              </div>

              <div className="career-filter-selects">
                <label className="career-select-wrap">
                  <span className="career-select-wrap__label">Location</span>
                  <select
                    className="career-select"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    aria-label="Filter by location"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc === 'All' ? 'All Locations' : loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="career-select-wrap">
                  <span className="career-select-wrap__label">Type</span>
                  <select
                    className="career-select"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    aria-label="Filter by job type"
                  >
                    {jobTypes.map((jt) => (
                      <option key={jt} value={jt}>
                        {jt === 'All' ? 'All Types' : jt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="career-select-wrap">
                  <span className="career-select-wrap__label">Sort By</span>
                  <select
                    className="career-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    aria-label="Sort positions"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="title-asc">Title (A–Z)</option>
                    <option value="exp-asc">Experience (Low to High)</option>
                    <option value="exp-desc">Experience (High to Low)</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="career-openings-toolbar__bottom">
              <div className="career-dept-pills" role="group" aria-label="Filter by department">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    className={`career-dept-pill ${selectedDept === dept ? 'career-dept-pill--active' : ''}`}
                    onClick={() => setSelectedDept(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
              {hasActiveFilters && (
                <button type="button" className="career-clear-filters" onClick={resetFilters}>
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          <div className="career-openings-layout">
            <div className="career-positions">
              {filteredPositions.length === 0 ? (
                <div className="career-empty-positions">
                  <h3>No matching positions found</h3>
                  <p>Try adjusting your search or filter criteria, or submit your resume for future openings.</p>
                  <div className="career-empty-positions__actions">
                    <button type="button" className="career-btn career-btn--outline" onClick={resetFilters}>
                      Reset Filters
                    </button>
                    <button type="button" className="career-btn career-btn--primary" onClick={() => openModal()}>
                      Submit General Resume
                    </button>
                  </div>
                </div>
              ) : (
                filteredPositions.map((job) => (
                <div key={job.id} id={`job-${job.slug}`} className={`career-job-card ${expandedJob === job.id ? 'career-job-card--expanded' : ''}`}>
                  <div
                    className="career-job-card__header"
                    role="button"
                    tabIndex={0}
                    aria-expanded={expandedJob === job.id}
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedJob(expandedJob === job.id ? null : job.id);
                      }
                    }}
                  >
                    <div className="career-job-card__meta">
                      <div className="career-job-card__top-meta">
                        <span className="career-job-card__dept">{job.department}</span>
                        <span className="career-job-card__posted">&middot; {formatTimeAgo(job.createdAt)}</span>
                      </div>
                      <h3 className="career-job-card__title">{job.title}</h3>
                      <div className="career-job-card__tags">
                        <span className="career-tag career-tag--location" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                          {job.location}
                        </span>
                        <span className="career-tag career-tag--exp" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                          {job.experience}
                        </span>
                        <span className="career-tag career-tag--type" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <div className="career-job-card__actions">
                      <button
                        type="button"
                        className="career-share-btn career-share-btn--icon"
                        onClick={(e) => handleOpenShareModal(e, job)}
                        title="Share job"
                        aria-label={`Share ${job.title}`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="18" cy="5" r="3" />
                          <circle cx="6" cy="12" r="3" />
                          <circle cx="18" cy="19" r="3" />
                          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                        </svg>
                      </button>
                      <button className="career-btn career-btn--primary career-btn--sm" onClick={(e) => { e.stopPropagation(); openModal(job); }}>
                        Apply Now
                      </button>
                      <span className="career-job-card__toggle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: expandedJob === job.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
                          <polyline points="6 9 12 15 18 9"/>
                        </svg>
                      </span>
                    </div>
                  </div>
                  {expandedJob === job.id && (
                    <div className="career-job-card__body">
                      <p className="career-job-card__desc">{job.description}</p>
                      <div className="career-job-card__cols">
                        <div>
                          <h4 className="career-job-card__section-title">Key Responsibilities</h4>
                          <ul className="career-job-card__list">{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
                        </div>
                        <div>
                          <h4 className="career-job-card__section-title">Requirements</h4>
                          <ul className="career-job-card__list">{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
                        </div>
                      </div>
                      <div className="career-job-card__footer-actions">
                        <button className="career-btn career-btn--primary career-btn--sm" onClick={() => openModal(job)}>
                          Apply for this Position
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                        </button>
                        <button
                          type="button"
                          className={`career-share-btn ${copiedJobSlug === job.slug ? 'career-share-btn--copied' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyJobLink(job);
                          }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                          </svg>
                          <span>{copiedJobSlug === job.slug ? 'Link Copied!' : 'Copy Job Link'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
              )}
            </div>

            {/* No Role Fallback */}
            <aside className="career-no-role">
              <div className="career-no-role__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <h3 className="career-no-role__title">Don't See a Role That Fits?</h3>
              <p className="career-no-role__desc">
                We're always interested in connecting with talented people. If you believe your skills and experience could contribute to Sentr AI, you can still send us your resume.
              </p>
              <button className="career-btn career-btn--primary" onClick={() => openModal()}>Submit Your Resume</button>
            </aside>
          </div>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      {modalOpen && (
        <div className="career-modal-backdrop" onClick={handleBackdrop} role="dialog" aria-modal="true" aria-label="Apply at Sentr AI">
          <div className="career-modal" ref={modalRef}>
            <div className="career-modal__header">
              <div>
                <h2 className="career-modal__title">
                  {selectedJob ? (
                    `Apply — ${selectedJob.title}`
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      Apply at <img src={logo} alt="Sentr AI" style={{ height: '1.4em', objectFit: 'contain' }} />
                    </span>
                  )}
                </h2>
                <p className="career-modal__subtitle">Tell us a little about yourself.</p>
              </div>
              <button className="career-modal__close" onClick={() => setModalOpen(false)} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="career-modal__body">
              {!submitted ? (
                <>
                  <div className="career-form__steps">
                    {['Personal Information', 'Professional Information', 'Additional Information'].map((label, idx) => (
                      <div key={idx} className={`career-form__step ${currentStep === idx + 1 ? 'active' : ''} ${currentStep > idx + 1 ? 'completed' : ''}`}>
                        <div className="career-form__step-circle">{currentStep > idx + 1 ? '✓' : idx + 1}</div>
                        <span className="career-form__step-label">{label}</span>
                      </div>
                    ))}
                  </div>
                  <form className="career-form" onSubmit={handleSubmit} noValidate>
                    {/* STEP 1: Personal Info */}
                    {currentStep === 1 && (
                      <div className="career-form__section">
                    <h3 className="career-form__section-title">Personal Information</h3>
                    <div className="career-form__row">
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-fullName">Full Name <span>*</span></label>
                        <input id="cf-fullName" name="fullName" type="text" required className="career-form__input" placeholder="Enter your full name" value={form.fullName} onChange={handleChange} />
                      </div>
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-email">Email Address <span>*</span></label>
                        <input id="cf-email" name="email" type="email" required className="career-form__input" placeholder="Enter your email address" value={form.email} onChange={handleChange} />
                      </div>
                    </div>
                    <div className="career-form__group">
                      <label className="career-form__label" htmlFor="cf-phone">Phone Number <span>*</span></label>
                      <input id="cf-phone" name="phone" type="tel" required className="career-form__input" placeholder="Enter your phone number" value={form.phone} onChange={handleChange} />
                    </div>
                      </div>
                    )}

                    {/* STEP 2: Professional Info */}
                    {currentStep === 2 && (
                      <>
                      <div className="career-form__section">
                    <h3 className="career-form__section-title">Professional Information</h3>
                    <div className="career-form__row">
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-currentRole">Current Job Title / Role</label>
                        <input id="cf-currentRole" name="currentRole" type="text" className="career-form__input" placeholder="e.g. Software Developer" value={form.currentRole} onChange={handleChange} />
                      </div>
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-experience">Years of Experience <span>*</span></label>
                        <select id="cf-experience" name="experience" required className="career-form__select" value={form.experience} onChange={handleChange}>
                          <option value="">Select experience level</option>
                          <option value="fresher">Fresher</option>
                          <option value="less-than-1">Less than 1 year</option>
                          <option value="1-2">1–2 years</option>
                          <option value="2-3">2–3 years</option>
                          <option value="3-5">3–5 years</option>
                          <option value="5+">5+ years</option>
                        </select>
                      </div>
                    </div>
                    <div className="career-form__row">
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-areaOfInterest">Area of Interest <span>*</span></label>
                        <select id="cf-areaOfInterest" name="areaOfInterest" required className="career-form__select" value={form.areaOfInterest} onChange={handleChange}>
                          <option value="">Select an area</option>
                          <option value="software-dev">Software Development</option>
                          <option value="ai-ml">AI / Machine Learning</option>
                          <option value="computer-vision">Computer Vision</option>
                          <option value="cybersecurity">Cybersecurity</option>
                          <option value="cloud">Cloud &amp; Infrastructure</option>
                          <option value="enterprise-it">Enterprise IT</option>
                          <option value="itam">IT Asset Management</option>
                          <option value="devops">DevOps</option>
                          <option value="sales">Sales &amp; Business Development</option>
                          <option value="marketing">Marketing</option>
                          <option value="pm">Project Management</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="career-form__group">
                        <label className="career-form__label">Preferred Work Location</label>
                        <div className="career-form__checkbox-group">
                          {['Noida', 'Remote', 'Hybrid', 'Open to relocation', 'Other'].map((loc) => (
                            <label key={loc} className="career-form__checkbox-label">
                              <input type="checkbox" name="workLocation" value={loc} checked={form.workLocation.includes(loc)} onChange={handleChange} className="career-form__checkbox" />
                              {loc}
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="career-form__row">
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-linkedin">LinkedIn Profile</label>
                        <input id="cf-linkedin" name="linkedin" type="url" className="career-form__input" placeholder="https://linkedin.com/in/..." value={form.linkedin} onChange={handleChange} />
                      </div>
                      <div className="career-form__group">
                        <label className="career-form__label" htmlFor="cf-portfolio">Portfolio / GitHub</label>
                        <input id="cf-portfolio" name="portfolio" type="url" className="career-form__input" placeholder="https://..." value={form.portfolio} onChange={handleChange} />
                      </div>
                    </div>
                  </div>

                  {/* Resume Upload */}
                  <div className="career-form__section">
                    <h3 className="career-form__section-title">Resume</h3>
                    <div className="career-form__group">
                      <label htmlFor="career-resume" className="career-form__label">Upload Your Resume <span>*</span></label>
                      <div
                        className={`career-form__upload ${form.resume ? 'career-form__upload--has-file' : ''}`}
                        role="button"
                        tabIndex={0}
                        aria-label="Upload your resume (PDF, DOC, or DOCX)"
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                      >
                        <input id="career-resume" ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
                        {form.resume ? (
                          <>
                            <div className="career-form__upload-icon career-form__upload-icon--success">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                            </div>
                            <div>
                              <p className="career-form__upload-filename">{form.resume.name}</p>
                              <p className="career-form__upload-hint">Click to replace</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="career-form__upload-icon">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                            </div>
                            <div>
                              <p className="career-form__upload-text">Click to upload your resume</p>
                              <p className="career-form__upload-hint">PDF, DOC, DOCX — Max 5 MB</p>
                            </div>
                          </>
                        )}
                      </div>
                        <p className="career-form__helper">Please upload your latest resume containing your education, experience, skills, and relevant projects.</p>
                      </div>
                    </div>
                    </>
                  )}

                    {/* STEP 3: Additional Info */}
                    {currentStep === 3 && (
                      <div className="career-form__section">
                        <h3 className="career-form__section-title">Additional Information</h3>
                        <div className="career-form__group">
                          <label className="career-form__label" htmlFor="cf-coverLetter">
                            Cover Letter / Message <span className="career-form__optional">(Optional)</span>
                          </label>
                          <textarea id="cf-coverLetter" name="coverLetter" className="career-form__textarea" rows={4} placeholder="Tell us why you would like to work with Sentr AI..." value={form.coverLetter} onChange={handleChange} />
                        </div>

                        {/* Consent */}
                        <div className="career-form__consent" style={{ marginTop: '2rem' }}>
                          <label className="career-form__consent-label">
                            <input type="checkbox" name="consent" required className="career-form__checkbox" checked={form.consent} onChange={handleChange} />
                            <span>
                              I confirm that the information provided above is accurate to the best of my knowledge, and I consent to Sentr AI processing my information for recruitment and employment-related purposes in accordance with its{' '}
                              <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
                            </span>
                          </label>
                        </div>

                        <TurnstileWidget
                          ref={turnstileRef}
                          action="career_apply"
                          onTokenChange={setTurnstileToken}
                        />
                      </div>
                    )}

                    {/* FORM FOOTER BUTTONS */}
                    <div className="career-form__footer">
                      {currentStep > 1 && (
                        <button type="button" className="career-btn career-btn--outline" onClick={handleBack}>
                          Back
                        </button>
                      )}
                      
                      {currentStep < 3 ? (
                        <button type="button" className="career-btn career-btn--primary" onClick={handleNext}>
                          Next Step
                        </button>
                      ) : (
                        <button type="submit" className="career-btn career-btn--primary" disabled={!form.consent || !form.resume || isSubmitting}>
                          {isSubmitting ? 'Submitting...' : 'Submit Application'}
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        </button>
                      )}
                    </div>
                    {submitError && (
                      <p role="alert" style={{ color: '#dc2626', fontSize: '0.88rem', marginTop: '0.75rem', marginBottom: 0 }}>
                        {submitError}
                      </p>
                    )}
                  </form>
                </>
              ) : (
                <div className="career-modal__success">
                  <div className="career-modal__success-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3 className="career-modal__success-title">Thank You for Your Application!</h3>
                  <p className="career-modal__success-desc">
                    Your application has been successfully submitted. Our team will review your application and get back to you shortly if your profile matches a current or upcoming opportunity.
                  </p>
                  <p className="career-modal__success-desc">We appreciate your interest in joining Sentr AI.</p>
                  <button className="career-btn career-btn--outline career-btn--lg" onClick={() => setModalOpen(false)}>
                    Back to Careers
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* SHARE JOB POPUP MODAL */}
      {shareModalJob && (
        <div
          className="career-modal-backdrop"
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setShareModalJob(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Share ${shareModalJob.title}`}
        >
          <div className="career-share-modal" data-lenis-prevent>
            <div className="career-share-modal__header">
              <div>
                <span className="career-share-modal__eyebrow">Share Opportunity</span>
                <h3 className="career-share-modal__title">{shareModalJob.title}</h3>
                <p className="career-share-modal__meta">
                  {shareModalJob.department} · {shareModalJob.location} · {shareModalJob.type}
                </p>
              </div>
              <button
                type="button"
                className="career-share-modal__close"
                onClick={() => setShareModalJob(null)}
                aria-label="Close share popup"
              >
                ✕
              </button>
            </div>

            <div className="career-share-modal__channels">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Check out this ${shareModalJob.title} role at Sentr AI: ${getJobShareUrl(shareModalJob.slug)}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="career-share-channel"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.19-1.24-6.19-3.5-8.42zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.69.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.01c0 5.47-4.46 9.9-9.98 9.9zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getJobShareUrl(shareModalJob.slug))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="career-share-channel"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Hiring: ${shareModalJob.title} at Sentr AI`)}&url=${encodeURIComponent(getJobShareUrl(shareModalJob.slug))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="career-share-channel"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0f172a" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>X / Twitter</span>
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(`${shareModalJob.title} — Careers at Sentr AI`)}&body=${encodeURIComponent(`Take a look at this opening at Sentr AI:\n\n${shareModalJob.title} (${shareModalJob.location})\n${getJobShareUrl(shareModalJob.slug)}`)}`}
                className="career-share-channel"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email</span>
              </a>
            </div>

            <div className="career-share-modal__copy-label">Direct Job Link</div>
            <div className="career-share-modal__copy-row">
              <input
                type="text"
                readOnly
                value={getJobShareUrl(shareModalJob.slug)}
                onClick={(e) => (e.target as HTMLInputElement).select()}
                className="career-share-modal__input"
                aria-label="Shareable job URL"
              />
              <button
                type="button"
                className={`career-btn career-btn--sm ${copiedJobSlug === shareModalJob.slug ? 'career-share-btn--copied-solid' : 'career-btn--primary'}`}
                onClick={() => handleCopyJobLink(shareModalJob)}
              >
                {copiedJobSlug === shareModalJob.slug ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CareerPage;
