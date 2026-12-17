import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import './BlogPage.css';
import heroBg from '../assets/blog/hero.webp';
import { FALLBACK_BLOGS, type BlogItem as Blog } from '../data/fallbackBlogs';
import { apiUrl } from '../utils/api';

const BLOG_SUB_PART1 = 'Practical insights across AI, cybersecurity, cloud technology, ';
const BLOG_SUB_PART2 = 'and modern business IT — from the Sentr AI team.';
const FULL_BLOG_SUBTITLE = BLOG_SUB_PART1 + BLOG_SUB_PART2;

export const BlogPage: React.FC = () => {
  const lenis = useLenis();
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>(FALLBACK_BLOGS);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(() =>
    slug ? FALLBACK_BLOGS.find((b) => b.slug === slug) || null : null
  );
  const [loading, setLoading] = useState(false);
  const [displayedLength, setDisplayedLength] = useState(0);
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    let currentLen = 0;
    let timeoutId: number;
    const totalLen = FULL_BLOG_SUBTITLE.length;

    const typeNextChar = () => {
      if (currentLen < totalLen) {
        currentLen++;
        setDisplayedLength(currentLen);
        const char = FULL_BLOG_SUBTITLE[currentLen - 1];
        const delay = char === '.' ? 180 : char === '—' ? 120 : char === ',' ? 75 : 20;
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

  useEffect(() => {
    fetch(apiUrl('/api/blogs/'))
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setBlogs(data);
        } else {
          setBlogs(FALLBACK_BLOGS);
        }
        setLoading(false);
      })
      .catch(() => {
        setBlogs(FALLBACK_BLOGS);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!slug || blogs.length === 0) {
      if (!slug) setSelectedBlog(null);
      return;
    }
    const matched = blogs.find((b) => b.slug === slug);
    if (matched) {
      setSelectedBlog(matched);
    }
  }, [slug, blogs]);

  const handleCloseModal = () => {
    setSelectedBlog(null);
    navigate('/blog');
  };

  // Lock body & Lenis scroll when modal is open
  useEffect(() => {
    if (selectedBlog) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [selectedBlog, lenis]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (selectedBlog || slug)) {
        setSelectedBlog(null);
        navigate('/blog');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedBlog, slug, navigate]);

  return (
    <main className="blog-page">
      {/* ── Hero ── */}
      <section
        className="blog-page__hero"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-label="Blog hero"
      >
        <div className="blog-page__hero-overlay" />
        <div className="container blog-page__hero-content">
          <h1 className="blog-page__hero-title">
            Sentr<span className="blog-page__hero-accent">AI</span> Blog
          </h1>
          <p className="blog-page__hero-sub" aria-label={FULL_BLOG_SUBTITLE}>
            {displayedLength <= BLOG_SUB_PART1.length ? (
              <>
                {BLOG_SUB_PART1.slice(0, displayedLength)}
                <span
                  className={`blog-typing-cursor ${isTypingDone ? 'blog-typing-cursor--done' : ''}`}
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                {BLOG_SUB_PART1}
                <br />
                {BLOG_SUB_PART2.slice(0, displayedLength - BLOG_SUB_PART1.length)}
                <span
                  className={`blog-typing-cursor ${isTypingDone ? 'blog-typing-cursor--done' : ''}`}
                  aria-hidden="true"
                />
              </>
            )}
          </p>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="blog-page__grid-section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>Loading latest insights...</div>
          ) : blogs.length === 0 ? (
             <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>No blogs have been published yet.</div>
          ) : (
            <div className="blog-page__grid">
              {blogs.map((blog) => (
                <article key={blog.id} className="bp-card">
                  <div className="bp-card__img-wrap">
                    {blog.featured_image ? (
                      <img src={blog.featured_image} alt={blog.title} className="bp-card__img" loading="lazy" />
                    ) : (
                      <div className="bp-card__img" style={{ background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ color: '#94a3b8' }}>No Image</span>
                      </div>
                    )}
                    <div className="bp-card__img-overlay" />
                    <div className="bp-card__overlay-content">
                      <span className="bp-card__tag" style={{ background: '#2563eb' }}>
                        {blog.category_details?.name || 'Uncategorized'}
                      </span>
                      <div className="bp-card__meta bp-card__meta--overlay">
                        <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                        <span className="bp-card__dot">·</span>
                        <span>{Math.ceil(blog.content.length / 1000)} min read</span>
                      </div>
                      <h2 className="bp-card__title bp-card__title--overlay">{blog.title}</h2>
                    </div>
                  </div>
                  <div className="bp-card__body">
                    <p className="bp-card__desc">{blog.short_description}</p>
                    <button
                      className="bp-card__btn"
                      onClick={() => navigate(`/blog/${blog.slug}`)}
                      aria-label={`Read article about ${blog.title}`}
                    >
                      Read Article
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Modal ── */}
      {selectedBlog && (
        <div
          className="blog-modal__backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label={selectedBlog.title}
          data-lenis-prevent
        >
          <div
            className="blog-modal"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div className="blog-modal__img-wrap">
              {selectedBlog.featured_image ? (
                <img src={selectedBlog.featured_image} alt={selectedBlog.title} className="blog-modal__img" />
              ) : (
                <div className="blog-modal__img" style={{ background: '#e2e8f0' }} />
              )}
              <div className="blog-modal__img-overlay" />
              <button
                className="blog-modal__close"
                onClick={handleCloseModal}
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
              <div className="blog-modal__img-text">
                <span
                  className="blog-modal__tag"
                  style={{ background: '#2563eb' }}
                >
                  {selectedBlog.category_details?.name || 'Uncategorized'}
                </span>
                <div className="blog-modal__meta">
                  <span>{new Date(selectedBlog.created_at).toLocaleDateString()}</span>
                  <span className="bp-card__dot">·</span>
                  <span>{Math.ceil(selectedBlog.content.length / 1000)} min read</span>
                </div>
                <h2 className="blog-modal__title">{selectedBlog.title}</h2>
              </div>
            </div>

            <div className="blog-modal__content">
              <div className="blog-modal__body">
                {selectedBlog.content.split('\n\n').map((para, i) => {
                  if (para.startsWith('**') && para.endsWith('**')) {
                    return (
                      <h3 key={i} className="blog-modal__subheading">
                        {para.replace(/\*\*/g, '')}
                      </h3>
                    );
                  }
                  const parts = para.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className="blog-modal__para">
                      {parts.map((part, j) =>
                        part.startsWith('**') && part.endsWith('**')
                          ? <strong key={j}>{part.replace(/\*\*/g, '')}</strong>
                          : part
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
