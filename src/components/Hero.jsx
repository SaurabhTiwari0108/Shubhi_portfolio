import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./Hero.css";

import profileImg from "../assets/Profile.png";
import resumePdf from "../assets/Shubhi.pdf";
import { FaGithub, FaLinkedin, FaCode, FaRocket } from "react-icons/fa";

export default function Hero() {
  const heroRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // GSAP ENTRANCE ANIMATIONS
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Social icons entrance
      gsap.from(".social-icons > *", {
        x: -80,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
      });

      // Left text entrance
      gsap.from(".left > *", {
        y: 50,
        opacity: 0,
        stagger: 0.18,
        duration: 1.1,
        ease: "power3.out",
      });

      // Profile showcase entrance
      gsap.from(".profile-card-wrapper", {
        scale: 0.8,
        opacity: 0,
        duration: 1.3,
        ease: "power3.out",
      });

      // Floating badges pop-in
      gsap.from(".floating-badge", {
        scale: 0.6,
        y: 25,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9,
        delay: 0.4,
        ease: "back.out(1.8)",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* AESTHETIC BACKGROUND GLOWS & GRID */}
      <div className="hero-bg-glow glow-red"></div>
      <div className="hero-bg-glow glow-purple"></div>
      <div className="hero-bg-grid"></div>

      {/* FIXED SOCIAL ICONS */}
      <div className="social-icons">
        <div>
          <a
            href="https://github.com/Shubhi2006"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <FaGithub />
          </a>
        </div>
        <div>
          <a
            href="https://www.linkedin.com/in/shubhi-shukla-78740b343/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* HERO MAIN CONTAINER */}
      <div className="hero-content">
        {/* LEFT TEXT CONTENT */}
        <div className="left" ref={leftRef}>
          <div className="intro-badge">
            <span className="sparkle">✦</span> Welcome to my portfolio
          </div>

          <h1>
            Shubhi
            <span>Full Stack Developer</span>
          </h1>

          <p>
            I build scalable web applications using React and backend
            technologies, combining them with AI to deliver smart and
            user-friendly experiences.
          </p>

          <div className="buttons">
            <a href="#projects">
              <button className="primary">View My Work</button>
            </a>
            <a href="#contact">
              <button className="secondary">Contact Me</button>
            </a>
            <a href={resumePdf} download="Shubhi_Resume.pdf">
              <button className="resume">Download Resume</button>
            </a>
          </div>
        </div>

        {/* RIGHT AESTHETIC PROFILE SHOWCASE */}
        <div className="right" ref={rightRef}>
          <div className="profile-container">
            {/* Ambient Animated Rings */}
            <div className="profile-ring ring-outer"></div>
            <div className="profile-ring ring-inner"></div>

            {/* Glowing Profile Card */}
            <div className="profile-card-wrapper">
              <div className="profile-card">
                <div className="profile-img-box">
                  <img src={profileImg} alt="Shubhi - Full Stack Developer" />
                  <div className="profile-img-overlay"></div>
                </div>
              </div>
            </div>

            {/* Floating Glass Badges */}
            <div className="floating-badge badge-top">
              <span className="status-indicator">
                <span className="status-dot"></span>
                <span className="status-ping"></span>
              </span>
              <span className="status-text">Available for Opportunities</span>
            </div>

            <div className="floating-badge badge-bottom-left">
              <span className="badge-icon">
                <FaCode />
              </span>
              <div className="badge-details">
                <strong>Full Stack</strong>
                <small>React & Backend</small>
              </div>
            </div>

            <div className="floating-badge badge-bottom-right">
              <span className="badge-icon red-accent">
                <FaRocket />
              </span>
              <div className="badge-details">
                <strong>AI & Web</strong>
                <small>Smart Solutions</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll">Scroll ↓</div>
    </section>
  );
}
