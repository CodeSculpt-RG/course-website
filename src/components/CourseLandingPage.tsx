'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { course, CTA_DESTINATION } from '@/config/program';
import './workshop.css';

const PROOF_IMAGES = [
  { src: '/images/hero-course.webp', alt: '3D printing workshop workstation' },
  { src: '/images/device-products.webp', alt: '3D printed consumer products' },
  { src: '/images/learning-cad.webp', alt: '3D CAD design and modelling' },
  { src: '/images/learning-print.webp', alt: '3D printer fabricating a part' },
  { src: '/images/story-creators.webp', alt: 'Makers creating 3D printed prototypes' },
  { src: '/images/story-manufacturers.webp', alt: 'Small-batch 3D printing production' },
];

const Cta = ({ children }: { children: string }) => (
  <a className="sw5-btn" href={CTA_DESTINATION}>
    {children}
  </a>
);

export function CourseLandingPage() {
  const headlineWords = course.hero.headline.split(' ');
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoModalOpen]);

  return (
    <div className="sw5">
      {/* Section 01: Announcement Bar */}
      <div className="sw5-bar">
        <i aria-hidden="true" />
        <span>{course.brand}</span>
        <span> | 5-hour Practical Course | Start From Home</span>
      </div>

      <main>
        {/* Sections 02-05: Hero, Brand Wordmark, Video & Trust Pills */}
        <section className="sw5-dark sw5-hero">
          <div className="sw5-w">
            <div className="sw5-logo-wrap" aria-label={course.brand}>
              <span className="sw5-logo-badge" aria-hidden="true">3D</span>
              <span className="sw5-logo-text">
                3D PRINTING <span className="sw5-gold">MILLIONAIRE</span>
              </span>
            </div>

            <h1 className="sw5-h1">
              {headlineWords.slice(0, 5).join(' ')}{' '}
              <span className="sw5-gold">{headlineWords.slice(5).join(' ')}</span>
            </h1>

            <p className="sw5-h1s">{course.hero.description}</p>

            <div className="sw5-vid" role="region" aria-label="Course introduction video">
              Video
            </div>

            <div>
              <Cta>{course.hero.cta}</Cta>
            </div>

            <div className="sw5-rate">
              <div className="sw5-rate-card">
                <span className="sw5-rate-icon" aria-hidden="true">
                  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                    <rect x="4" y="5" width="28" height="25" rx="3" stroke="#F2B93B" strokeWidth="2.2" />
                    <path d="M4 11H32" stroke="#F2B93B" strokeWidth="2" />
                    <path d="M18 11V16" stroke="#F2B93B" strokeWidth="2" strokeLinecap="round" />
                    <path d="M15 16H21L19.5 19.5H16.5L15 16Z" fill="#F2B93B" />
                    <path d="M18 20L23 22.75V27.25L18 30L13 27.25V22.75L18 20Z" stroke="#F2B93B" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M13 22.75L18 25.5L23 22.75M18 25.5V30" stroke="#F2B93B" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M7 30H29" stroke="#F2B93B" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
                <div className="sw5-rate-body">
                  <span className="sw5-rate-title">Live 3D Printing</span>
                  <span className="sw5-rate-gold">Millionaire Business Program</span>
                </div>
              </div>

              <div className="sw5-rate-card">
                <span className="sw5-rate-icon" aria-hidden="true">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="4" y="6" width="24" height="22" rx="3.5" stroke="#F2B93B" strokeWidth="2.2" />
                    <path d="M10 3.5V7.5M22 3.5V7.5M4 12H28" stroke="#F2B93B" strokeWidth="2.2" strokeLinecap="round" />
                    <rect x="8.5" y="15.5" width="3" height="3" rx="0.7" fill="#F2B93B" />
                    <rect x="14.5" y="15.5" width="3" height="3" rx="0.7" fill="#F2B93B" />
                    <rect x="20.5" y="15.5" width="3" height="3" rx="0.7" fill="#F2B93B" />
                    <rect x="8.5" y="21" width="3" height="3" rx="0.7" fill="#F2B93B" />
                    <rect x="14.5" y="21" width="3" height="3" rx="0.7" fill="#F2B93B" />
                    <rect x="20.5" y="21" width="3" height="3" rx="0.7" fill="#F2B93B" />
                  </svg>
                </span>
                <div className="sw5-rate-body">
                  <span className="sw5-rate-title">18 December 2026</span>
                  <span className="sw5-rate-meta">
                    <span>Live Session</span>
                    <span className="sw5-live-badge">
                      <span className="sw5-live-dot" aria-hidden="true" />
                      LIVE
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="sw5-att-line">
              <span className="sw5-att-rule" aria-hidden="true" />
              <p className="sw5-att">
                From 3D Printer to a Profitable Manufacturing Business — Live, Step-by-Step.
              </p>
              <span className="sw5-att-rule sw5-att-rule-r" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* Section 06: Showcase & Product Wall */}
        <section className="sw5-sec sw5-cream sw5-c" aria-label="What you can build">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.opportunities.heading}</h2>
            <p className="sw5-sub">{course.opportunities.description}</p>

            <div className="sw5-wall-grid">
              {PROOF_IMAGES.map((img) => (
                <div key={img.src} className="sw5-wall-item">
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 860px) 100vw, 340px" />
                </div>
              ))}
            </div>

            <p className="sw5-fine">{course.transformation.disclaimer}</p>
          </div>
        </section>

        {/* Section 07: Before vs After Comparison */}
        <section className="sw5-sand sw5-ba sw5-c">
          <div className="sw5-w">
            <h2 className="sw5-h2">
              From a complete beginner to{' '}
              <span className="sw5-hl">starting your own 3D printing business.</span>
            </h2>

            <div className="sw5-bag">
              <article className="sw5-bac">
                <h3>Before</h3>
                {course.transformation.before.map((item) => (
                  <div className="sw5-bai" key={item}>
                    <i aria-hidden="true">×</i>
                    <b>{item}</b>
                  </div>
                ))}
              </article>

              <div className="sw5-vs" aria-hidden="true">VS</div>

              <article className="sw5-bac af">
                <h3>After — Your Business Roadmap</h3>
                {course.transformation.after.map((item) => (
                  <div className="sw5-bai" key={item}>
                    <i aria-hidden="true">✓</i>
                    <b>{item}</b>
                  </div>
                ))}
              </article>
            </div>

            <div className="sw5-cta">
              <Cta>{course.hero.cta}</Cta>
            </div>
            <p className="sw5-fine">{course.transformation.disclaimer}</p>
          </div>
        </section>

        {/* Section 08: Business Opportunities 2-Column Grid */}
        <section className="sw5-sec sw5-cream sw5-c">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.opportunities.heading}</h2>
            <p className="sw5-sub">{course.opportunities.description}</p>

            <div className="sw5-sof">
              {course.opportunities.items.map(([n, title, industry, desc], idx) => (
                <article className="sw5-sofc" key={n}>
                  <div className="sw5-sofc-thumb">
                    <Image
                      src={PROOF_IMAGES[idx % PROOF_IMAGES.length].src}
                      alt={title}
                      fill
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <small>{n} • {industry}</small>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="sw5-cta">
              <Cta>{course.opportunities.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Sections 09 & 10: 4 Pillars + Dark Tactical Callout + 4-Video Experience */}
        <section className="sw5-sec sw5-sand sw5-c">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.pillars.heading}</h2>
            <p className="sw5-sub">{course.pillars.description}</p>

            <div className="sw5-four">
              {course.pillars.items.map(([title, desc]) => (
                <article className="sw5-fc" key={title}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="sw5-tac">
              <h3 className="sw5-gold">{course.practical.heading}</h3>
              <p>{course.practical.description}</p>
            </div>

            <p className="sw5-vh">{course.experience.heading}</p>
            <p className="sw5-sub" style={{ marginTop: 0, marginBottom: 24 }}>
              {course.experience.description}
            </p>

            <div className="sw5-vids4">
              {['Lesson 01 Preview', 'Machine Demo', 'Pricing Walkthrough', 'Launch Roadmap'].map(
                (label) => (
                  <div key={label} className="sw5-vid-sm" role="region" aria-label={label}>
                    Video
                  </div>
                )
              )}
            </div>

            <div className="sw5-cta">
              <Cta>{course.experience.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 11: Founder Story Split (Cream, Image Right) */}
        <section className="sw5-sec sw5-cream" id="founder-story">
          <div className="sw5-w sw5-two">
            <div>
              <h2 className="sw5-h2">{course.founderStory.heading}</h2>
              <p className="sw5-sub">{course.founderStory.description}</p>
              <ul className="sw5-chk">
                {course.founderStory.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="sw5-cta l">
                <button
                  type="button"
                  className="sw5-btn"
                  onClick={() => setVideoModalOpen(true)}
                >
                  {course.founderStory.cta}
                </button>
              </div>
            </div>

            <div className="sw5-d1img-wrap">
              <Image
                src={course.founderStory.image}
                alt={course.founderStory.imageAlt}
                fill
                sizes="(max-width: 860px) 100vw, 520px"
              />
            </div>
          </div>
        </section>

        {/* Section 11b: Why Now Is The Right Time To Start (Sand) */}
        <section className="sw5-sec sw5-sand sw5-c" id="why-now">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.whyNow.heading}</h2>

            <div className="sw5-four">
              {course.whyNow.items.map(([num, title, desc]) => (
                <article className="sw5-fc" key={num}>
                  <span className="sw5-fc-num">{num}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="sw5-cta">
              <Cta>{course.hero.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 12: Beginner Friendly (Dark, Image Left) */}
        <section className="sw5-sec sw5-dark w5f-d2">
          <div className="sw5-w sw5-two">
            <div>
              <h2 className="sw5-h2">
                You Don&apos;t Need To Be An Engineer.{' '}
                <span className="sw5-gold">You Need The Willingness To Build.</span>
              </h2>
              <p className="sw5-sub">{course.beginner.description}</p>
              <ul className="sw5-chk">
                {course.final.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="sw5-cta l">
                <Cta>{course.beginner.cta}</Cta>
              </div>
            </div>

            <div className="sw5-d1img-wrap w5f-d2img">
              <Image
                src="/images/learning-print.webp"
                alt="3D printer creating physical products"
                fill
                sizes="(max-width: 860px) 100vw, 520px"
              />
            </div>
          </div>
        </section>

        {/* Section 13: Who Is This Course For? (3-Column Grid) */}
        <section className="sw5-sec sw5-cream sw5-c">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.audience.subheading}</h2>
            <p className="sw5-sub">{course.audience.description}</p>

            <div className="sw5-rv">
              {course.audience.items.map(([num, title, desc]) => (
                <article className="sw5-rc" key={num}>
                  <span className="sw5-rc-num">{num}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="sw5-cta">
              <Cta>{course.beginner.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 13b: Who Is This Course NOT For? (Sand) */}
        <section className="sw5-sec sw5-sand sw5-c" id="not-for">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.notFor.heading}</h2>

            <div className="sw5-notfor-card">
              {course.notFor.items.map((item) => (
                <div className="sw5-bai" key={item}>
                  <i aria-hidden="true">×</i>
                  <b>{item}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 14: Home Business Objection Handling (Cream) */}
        <section className="sw5-sec sw5-cream" id="home-business">
          <div className="sw5-w sw5-two">
            <div>
              <h2 className="sw5-h2">{course.home.heading}</h2>
              <p className="sw5-sub">{course.home.description}</p>
              <ul className="sw5-chk">
                {course.home.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="sw5-home-callout">
                <p>{course.home.support}</p>
                <strong>{course.home.emphasis}</strong>
              </div>
              <div className="sw5-cta l">
                <Cta>{course.home.cta}</Cta>
              </div>
            </div>

            <div className="sw5-d1img-wrap">
              <Image
                src="/images/device-products.webp"
                alt="3D printed products manufactured from home"
                fill
                sizes="(max-width: 860px) 100vw, 520px"
              />
            </div>
          </div>
        </section>

        {/* Timing Callout (Sand) */}
        <section className="sw5-sec sw5-sand w5f-hol" id="timing-callout">
          <div className="sw5-w sw5-two">
            <div>
              <h2 className="sw5-h2">{course.final.heading}</h2>
              <p className="sw5-sub">{course.final.description}</p>

              <ul className="sw5-chk">
                {course.final.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="sw5-cta l">
                <Cta>{course.final.cta}</Cta>
              </div>
            </div>

            <div className="w5f-timing-card">
              <span className="w5f-timing-tag">START FROM HOME</span>
              <blockquote className="w5f-timing-quote">
                &ldquo;{course.final.emphasis}&rdquo;
              </blockquote>
              <div className="w5f-timing-divider" aria-hidden="true" />
              <p className="w5f-timing-close">{course.final.close}</p>
              <div className="w5f-timing-pills">
                <span>1 Machine</span>
                <span>Core Skills</span>
                <span>30-Day Roadmap</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 16: Dark 3-Card Framework & Signature Quote */}
        <section className="sw5-sec sw5-dark">
          <div className="sw5-w">
            <h2 className="sw5-3h">
              Built for <span className="sw5-gold">Practical Execution</span> From Home.
            </h2>

            <div className="sw5-3">
              <div className="sw5-3c">
                <div className="sw5-3n">01 • Business Model</div>
                <p>Choose from 8 proven 3D printing niches</p>
                <small>Pick the right model for your goals</small>
                <span className="sw5-stamp">MODEL</span>
              </div>
              <div className="sw5-3c">
                <div className="sw5-3n">02 • Manufacturing</div>
                <p>Start with 1 reliable desktop printer</p>
                <small>No factory or large inventory required</small>
                <span className="sw5-stamp">BUILD</span>
              </div>
              <div className="sw5-3c">
                <div className="sw5-3n">03 • Customer Growth</div>
                <p>First-100-customers acquisition playbook</p>
                <small>Instagram, WhatsApp, marketplaces &amp; B2B</small>
                <span className="sw5-stamp">LAUNCH</span>
              </div>
            </div>

            <div className="sw5-al">
              <blockquote>
                &ldquo;{course.home.emphasis}&rdquo;
              </blockquote>
              <div className="sw5-sig">
                <span>{course.brand}</span>
              </div>
            </div>

            <div className="sw5-cta">
              <Cta>{course.home.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 8: What You'll Learn Inside The Course */}
        <section className="sw5-sec sw5-cream" id="curriculum">
          <div className="sw5-w">
            <div className="sw5-c">
              <span className="sw5-cur-eyebrow">COURSE CURRICULUM</span>
              <h2 className="sw5-h2">{course.curriculum.heading}</h2>
              <p className="sw5-sub">{course.pillars.description}</p>
            </div>

            <div className="sw5-cur-grid">
              {course.curriculum.items.map(([num, title, desc], idx) => (
                <article
                  className={idx === 6 ? 'sw5-cur-card sw5-cur-cap' : 'sw5-cur-card'}
                  key={num}
                >
                  <div className="sw5-cur-top">
                    <span className="sw5-cur-num">
                      {idx === 6 ? `${num} · FINAL ROADMAP` : `MODULE ${num}`}
                    </span>
                    <span className="sw5-cur-chk" aria-hidden="true">
                      ✓
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="sw5-cta">
              <Cta>{course.hero.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 9: Five Free Bonuses */}
        <section className="sw5-sec sw5-dark sw5-bonuses" id="bonuses">
          <div className="sw5-w">
            <div className="sw5-c">
              <span className="sw5-bonus-eyebrow">{course.bonuses.eyebrow}</span>
              <h2 className="sw5-h2">
                {course.bonuses.heading}{' '}
                <span className="sw5-gold">{course.bonuses.headingAccent}</span>
              </h2>
            </div>

            <div className="sw5-bonus-grid">
              {course.bonuses.items.map(([label, title, desc]) => (
                <article className="sw5-bonus-card" key={label}>
                  <div className="sw5-bonus-top">
                    <span className="sw5-bonus-tag">{label}</span>
                    <span className="sw5-bonus-free">FREE</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="sw5-cta">
              <Cta>{course.hero.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 10: Course Pricing Section */}
        <section className="sw5-sec sw5-cream" id="pricing">
          <div className="sw5-w">
            <h2 className="sw5-h2 sw5-c">{course.pricing.heading}</h2>

            <div className="sw5-offer-card">
              <div className="sw5-offer-left">
                <div className="sw5-kit" aria-hidden="true">
                  <div className="sw5-wb">
                    <small>3D PRINTING</small>
                    <b>
                      Business
                      <span>Launch</span>
                      Workbook
                    </b>
                    <em>5-Hour Practical Course</em>
                  </div>
                  <div className="sw5-bg">
                    <small>COURSE KIT</small>
                    <b>3D<br />Printing</b>
                    <i>ROADMAP</i>
                    <u>INCLUDED</u>
                  </div>
                </div>

                <div className="sw5-offer-price">
                  {course.pricing.priceNote}
                </div>
              </div>

              <div className="sw5-offer-right">
                <h3>{course.pricing.title}</h3>
                <p className="sw5-offer-sub">{course.pricing.subtitle}</p>

                <p className="sw5-offer-label">{course.pricing.includedLabel}</p>
                <ul className="sw5-offer-list">
                  {course.pricing.includedItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <Cta>{course.pricing.cta}</Cta>
              </div>
            </div>

            <p className="sw5-fine">{course.transformation.disclaimer}</p>
          </div>
        </section>

        {/* Section 21: FAQ */}
        <section className="sw5-sec sw5-sand">
          <div className="sw5-w">
            <h2 className="sw5-h2 sw5-c">Frequently Asked Questions</h2>
            <div className="sw5-faq">
              {course.faqs.map(([question, answer], index) => (
                <details key={question}>
                  <summary>
                    {index + 1}. {question}
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
            <div className="sw5-cta">
              <Cta>{course.final.cta}</Cta>
            </div>
          </div>
        </section>

        {/* Section 22: Final Conversion */}
        <section className="sw5-dark sw5-end" id="enrolment-pending">
          <div className="sw5-w">
            <h2 className="sw5-h2">{course.final.close}</h2>
            <div className="sw5-cta">
              <Cta>{course.final.cta}</Cta>
            </div>
            <div className="sw5-ed">
              <span>{course.brand}</span>
              <span>5-hour Practical Course</span>
              <span>Start From Home</span>
            </div>
          </div>
        </section>
      </main>

      {/* Section 23: Footer */}
      <footer className="sw5-ft">
        <p>{course.transformation.disclaimer}</p>
        <p>© 2026 {course.brand}. All rights reserved. Course enrolment destination pending.</p>
      </footer>

      {videoModalOpen ? (
        <div
          className="sw5-modal-backdrop"
          role="presentation"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="sw5-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="founder-video-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sw5-modal-head">
              <b id="founder-video-title">{course.founderStory.cta}</b>
              <button
                type="button"
                className="sw5-modal-close"
                aria-label="Close video modal"
                onClick={() => setVideoModalOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="sw5-modal-player">
              {course.founderStory.videoUrl ? (
                <video
                  src={course.founderStory.videoUrl}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <div className="sw5-modal-empty">
                  <span>Video</span>
                  <small>Factory journey video will play here once connected.</small>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
