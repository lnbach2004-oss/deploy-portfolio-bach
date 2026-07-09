"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "./CountUp";

const GALLERY_PHOTOS = Array.from({ length: 13 }, (_, i) =>
  `/gallery/photo-${String(i + 1).padStart(2, "0")}.jpg`
);
const GALLERY_LOOP = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];

export default function PortfolioClient({ projects, about, honors, skillGroups }) {
  const [loaderHidden, setLoaderHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState(0);
  const markRef = useRef(null);
  const cvBtnRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaderHidden(true), 1300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    function handleMove(e) {
      const mark = markRef.current;
      if (!mark) return;
      const r = mark.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 160) {
        mark.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
      } else {
        mark.style.transform = "translate(0,0)";
      }
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  function toggleProject(i) {
    setOpenProject((prev) => (prev === i ? -1 : i));
  }

  function handleCvMove(e) {
    const btn = cvBtnRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transition = "transform 0.05s linear";
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  }
  function handleCvLeave() {
    const btn = cvBtnRef.current;
    if (!btn) return;
    btn.style.transition = "transform 0.3s ease";
    btn.style.transform = "translate(0,0)";
  }

  function handleTilt(e, maxDeg) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform 0.15s ease";
    el.style.transform = `perspective(600px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)`;
  }
  function handleTiltLeave(e) {
    e.currentTarget.style.transform = "perspective(600px) rotateX(0) rotateY(0)";
  }

  function handleSpotMove(e) {
    const parent = e.currentTarget;
    const spot = parent.querySelector("[data-spot]");
    if (!spot) return;
    const r = parent.getBoundingClientRect();
    const xPct = ((e.clientX - r.left) / r.width) * 100;
    const yPct = ((e.clientY - r.top) / r.height) * 100;
    spot.style.setProperty("--sx", xPct + "%");
    spot.style.setProperty("--sy", yPct + "%");
    spot.style.opacity = "1";
  }
  function handleSpotLeave(e) {
    const spot = e.currentTarget.querySelector("[data-spot]");
    if (spot) spot.style.opacity = "0";
  }

  return (
    <>
      <div id="loader" className={loaderHidden ? "hide" : ""}>
        <div className="loader-text disp">BACH</div>
        <div className="loader-bar">
          <span></span>
        </div>
      </div>

      <nav id="nav">
        <div className="home-pill" onClick={() => setMenuOpen(true)}>
          MENU
        </div>
        <div className="mark" ref={markRef}>
          <div className="diamond"></div>
        </div>
      </nav>

      <div id="menu" className={menuOpen ? "open" : ""}>
        <div className="close" onClick={() => setMenuOpen(false)}>
          CLOSE ✕
        </div>
        <a href="#about" onClick={() => setMenuOpen(false)}>About me</a>
        <a href="#works" onClick={() => setMenuOpen(false)}>My works</a>
        <a href="#honor" onClick={() => setMenuOpen(false)}>My honor</a>
        <a href="#perspective" onClick={() => setMenuOpen(false)}>Perspective</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <section id="hero">
        <div className="hero-top">
          <div className="avatar-slot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/ava.jpg" alt="Le Ngoc Bach" />
          </div>
          <span className="eyebrow">(BUSINESS ANALYST)</span>
          <p className="hero-line head">
            We can speak the same language and still not understand each other.
          </p>
          <p className="hero-role">
            Le Ngoc Bach — turning vague problems into things people can actually use.
          </p>
          <div className="quick-facts">
            <span>22 years old</span>
            <span>Bachelor&apos;s degree</span>
            <span>Vietnamese &amp; English</span>
            <span>6+ months experience</span>
            <span>Ho Chi Minh City</span>
            <span>
              <span className="status-dot"></span>Open to work
            </span>
          </div>
        </div>
        <div className="hero-bleed-wrap">
          <div className="bleed">BACH</div>
        </div>
      </section>

      <section id="about" className="wrap">
        <span className="sec-eyebrow">(ABOUT ME)</span>
        <p className="big-para">
          I do not see solving problems as work. To me it is a game I genuinely enjoy playing,
          where the reward is not <b>the best solution</b>, but the most fitting one for the right
          person, at the right time.
        </p>
        <div className="about-list">
          {about.map((row) => (
            <div className="about-row" key={row.tag}>
              <span className="tag">{row.tag}</span>
              <p>{row.content}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="works" className="wrap">
        <span className="sec-eyebrow">(MY WORKS)</span>
        <div className="stats-strip">
          <div className="stat">
            <div className="num">
              <CountUp target={3} />
            </div>
            <div className="label">Projects delivered</div>
          </div>
          <div className="stat">
            <div className="num">
              <CountUp target={27} />
            </div>
            <div className="label">Connections I&apos;ve worked with</div>
          </div>
        </div>
        <p className="stats-note">... and still counting</p>

        {projects.map((p, i) => (
          <div className={`project${openProject === i ? " open" : ""}`} key={p.title}>
            <div className="project-head" onClick={() => toggleProject(i)}>
              <h3 className="head">{p.title}</h3>
              <span className="idx">{p.idx}</span>
            </div>
            <div className="project-panel">
              <div className="panel-inner">
                <div className="meta-list">
                  <div>
                    <span>Role</span>
                    <span>{p.role}</span>
                  </div>
                  <div>
                    <span>Client</span>
                    <span>{p.client}</span>
                  </div>
                  <div>
                    <span>Team</span>
                    <span>{p.team}</span>
                  </div>
                  <div>
                    <span>{p.typeLabel || "Type"}</span>
                    <span>{p.type}</span>
                  </div>
                  <div className="img-slots">
                    <div
                      className={`img-slot${p.image1 ? " filled" : ""}`}
                      onMouseMove={(e) => handleTilt(e, 8)}
                      onMouseLeave={handleTiltLeave}
                    >
                      {p.image1 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image1} alt={`${p.title} photo 1`} />
                      ) : (
                        "Image slot 1"
                      )}
                    </div>
                    <div
                      className={`img-slot${p.image2 ? " filled" : ""}`}
                      onMouseMove={(e) => handleTilt(e, 8)}
                      onMouseLeave={handleTiltLeave}
                    >
                      {p.image2 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image2} alt={`${p.title} photo 2`} />
                      ) : (
                        "Image slot 2"
                      )}
                    </div>
                  </div>
                </div>
                <div className="step-col">
                  <div className="step">
                    <b>Problem</b>
                    {p.problem}
                  </div>
                  <div className="step">
                    <b>What I did</b>
                    {p.whatIDid}
                  </div>
                  <div className="step">
                    <b>Result &amp; value</b>
                    {p.result}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section id="honor" className="wrap">
        <span className="sec-eyebrow">(MY HONOR)</span>
        <div className="stats-strip">
          <div className="stat">
            <div className="num">
              <CountUp target={3.5} decimals={1} />/4
            </div>
            <div className="label">GPA</div>
          </div>
          <div className="stat">
            <div className="num">
              <CountUp target={5} />
            </div>
            <div className="label">Academic scholarships</div>
          </div>
        </div>

        {honors.map((row) => (
          <div
            className="award-row"
            key={row.category}
            onMouseMove={(e) => handleTilt(e, 3)}
            onMouseLeave={handleTiltLeave}
          >
            <span className="cat">{row.category}</span>
            <span className="title">{row.title}</span>
            <span className="desc">{row.description}</span>
            <span className="diamond"></span>
          </div>
        ))}
      </section>

      <section id="perspective" className="wrap" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
        <div className="spotlight" data-spot></div>
        <div className="sec-content">
          <span className="sec-eyebrow">(BA IN MY PERSPECTIVE)</span>
          <div className="persp-grid">
            <div className="persp-mark">
              <div className="diamond"></div>
            </div>
            <div>
              <p className="persp-quote">
                The most important skill for a BA is <b>communication</b>. Effective communication
                leads to correct understanding, which leads to correct application, which leads to
                the best possible outcome.
              </p>
            </div>
          </div>
          <div className="skill-groups">
            {skillGroups.map((g) => (
              <div key={g.group}>
                <span className="skill-group-label">{g.group}</span>
                <div className="tag-row">
                  {g.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery">
        <span className="sec-eyebrow">(A FEW MOMENTS)</span>
        <div className="gallery-track-outer">
          <div className="gallery-track">
            {GALLERY_LOOP.map((src, i) => (
              <div className="frame" key={`${src}-${i}`}>
                <div className="frame-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Bach — moment ${(i % 13) + 1}`} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" onMouseMove={handleSpotMove} onMouseLeave={handleSpotLeave}>
        <div className="spotlight" data-spot></div>
        <div className="sec-content">
          <div className="contact-top">
            <span className="sec-eyebrow">(LET&apos;S CONNECT)</span>
            <a href="mailto:lnbach2004@gmail.com" className="contact-email">
              lnbach2004@gmail.com
            </a>
            <p className="contact-sub">(+84) 0828281808 &nbsp;·&nbsp; linkedin.com/in/bachle112</p>
            <a
              href="/Le-Ngoc-Bach-CV.pdf"
              download
              className="cv-btn"
              ref={cvBtnRef}
              onMouseMove={handleCvMove}
              onMouseLeave={handleCvLeave}
            >
              Download CV
            </a>
          </div>
          <div className="footer-bleed">
            <div className="bleed">BACH</div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Le Ngoc Bach</span>
            <span>Business Analyst</span>
          </div>
        </div>
      </section>
    </>
  );
}
