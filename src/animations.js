import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPortfolioAnimations() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  gsap.defaults({ ease: 'power4.out' });
  gsap.set('.hero-title span', { yPercent: 120, scaleY: 0.56, transformOrigin: '50% 100%' });
  gsap.set('.hero-right span', { x: 180, scaleX: 0.72, opacity: 0, transformOrigin: '100% 50%' });
  gsap.set('.hero-left .eyebrow, .hero-left p, .hero-actions', { y: 42, opacity: 0 });
  gsap.set('.hero-video', { scale: 1.18, clipPath: 'inset(18% 18% 18% 18%)' });
  gsap.set('.hero-marquee', { y: 120, opacity: 0 });
  gsap.set('.hero-metrics .border-glow-card, .hero-metrics .metric-card', { y: 72, opacity: 0, rotateX: -12 });
  gsap.set('.nav', { y: -90, opacity: 0 });

  const opening = gsap.timeline({ delay: 0.15 });
  opening
    .to('.opening-mark', { opacity: 1, y: 0, duration: 0.8 })
    .to('.opening-mark', { letterSpacing: '0.42em', opacity: 0, duration: 0.7, ease: 'power3.inOut' }, '+=0.18')
    .to('.opening-panel-left', { xPercent: -102, duration: 1.35, ease: 'expo.inOut' }, '-=0.2')
    .to('.opening-panel-right', { xPercent: 102, duration: 1.35, ease: 'expo.inOut' }, '<')
    .to('.opening-curtain', { autoAlpha: 0, duration: 0.2, pointerEvents: 'none' })
    .to('.nav', { y: 0, opacity: 1, duration: 1.05 }, '-=1.0')
    .to('.hero-video', { scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.out' }, '-=1.0')
    .to('.hero-title span', { yPercent: 0, scaleY: 1, duration: 1.25, stagger: 0.12 }, '-=1.25')
    .to('.hero-right span', { x: 0, scaleX: 1, opacity: 1, duration: 1.25, stagger: 0.1 }, '-=1.05')
    .to('.hero-left .eyebrow, .hero-left p, .hero-actions', { y: 0, opacity: 1, duration: 0.95, stagger: 0.1 }, '-=0.8')
    .to('.hero-marquee', { y: 0, opacity: 1, duration: 1.25 }, '-=0.85')
    .to('.hero-metrics .border-glow-card, .hero-metrics .metric-card', { y: 0, opacity: 1, rotateX: 0, duration: 1.05, stagger: 0.11 }, '-=0.75');

  gsap.utils.toArray('.profile, .work, .strength, .closing').forEach((section) => {
    const giant = section.querySelector('.section-giant');
    const heading = section.querySelector('.section-head, .profile-copy > h2, .closing-inner > h2');
    const cards = section.querySelectorAll('.border-glow-card, .contact-grid span, .timeline div, .stat, .project-card, .strength-card');
    const images = section.querySelectorAll('.project-image');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 74%',
        once: true,
      },
    });

    if (giant) {
      tl.fromTo(giant, { xPercent: -18, y: 80, opacity: 0, scaleX: 0.72 }, { xPercent: 0, y: 0, opacity: 1, scaleX: 1, duration: 1.25, ease: 'expo.out' });
    }
    if (heading) {
      tl.fromTo(heading, { y: 54, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.0 }, '-=0.65');
    }
    if (cards.length) {
      tl.fromTo(cards, { y: 88, opacity: 0, rotateX: -10, clipPath: 'inset(14% 0 0 0)' }, { y: 0, opacity: 1, rotateX: 0, clipPath: 'inset(0% 0 0 0)', duration: 1.0, stagger: 0.075 }, '-=0.35');
    }
    images.forEach((image) => {
      gsap.fromTo(image, { backgroundPosition: '50% 58%', scale: 1.08, clipPath: 'inset(0 0 100% 0)' }, {
        backgroundPosition: '50% 46%',
        scale: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.45,
        ease: 'expo.out',
        scrollTrigger: { trigger: image, start: 'top 82%', once: true },
      });
    });
  });

  gsap.to('.hero-video', {
    yPercent: 7,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.8,
    },
  });
}
