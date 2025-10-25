import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const socialRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          descRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          ctaRef.current.children,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.2,
          },
          '-=0.5'
        )
        .from(
          socialRef.current.children,
          {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
          },
          '-=0.3'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-container">
        <div className="hero-content">
          <h1 ref={titleRef} className="hero-title">
            Hi, I'm <span className="gradient-text">Qiageng Berke Jaisyurohman</span>
          </h1>
          <h2 ref={subtitleRef} className="hero-subtitle">
            Full Stack Developer
          </h2>
          <p ref={descRef} className="hero-description">
            I craft beautiful digital experiences with clean code and stunning designs.
            Passionate about creating web applications that make a difference.
          </p>
          <div ref={ctaRef} className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
          <div ref={socialRef} className="hero-social">
            <a
                          href="https://github.com/syberke"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <Github size={24} />
            </a>
            <a
                          href="https://www.linkedin.com/in/qiageng-berke-jaisyurrohman-b79080333/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <Linkedin size={24} />
            </a>
            <a href="qiageng.berke31@smk.belajar.id" className="social-link">
              <Mail size={24} />
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <ArrowDown size={24} className="scroll-arrow" />
        </div>
      </div>
      <div className="hero-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
    </section>
  );
};

export default Hero;
