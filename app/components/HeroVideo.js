'use client';

import { useEffect, useRef, useState } from 'react';

const slides = [
  { src: '/media/sixtus-hero.mp4', label: 'Sixtus Motors', poster: '/images/hero.jpg' },
  { src: '/media/sixtus-motor-grader.mp4', label: 'Motor grader', portrait: true },
  { src: '/media/sixtus-howo-truck.mp4', label: 'HOWO truck', portrait: true },
  { src: '/media/sixtus-wheel-loader.mp4', label: 'Wheel loader', portrait: true },
  { src: '/media/sixtus-tracked-excavator.mp4', label: 'Tracked excavator', portrait: true },
];

const slideDuration = 12000;

export default function HeroVideo() {
  const carousel = useRef(null);
  const video = useRef(null);
  const touchStart = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [failedSlide, setFailedSlide] = useState(null);
  const slide = slides[activeSlide];
  const canPlay = !paused && visible && pageVisible;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPaused(motion.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio > 0.1);
    }, { threshold: 0.1 });

    updateMotion();
    updateVisibility();
    observer.observe(carousel.current);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const media = video.current;
    let cancelled = false;

    if (canPlay) {
      media.play().catch((error) => {
        if (!cancelled && error.name === 'NotAllowedError') setPaused(true);
      });
    } else {
      media.pause();
    }

    return () => { cancelled = true; };
  }, [activeSlide, canPlay]);

  useEffect(() => {
    if (!canPlay) return;

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideDuration);

    return () => window.clearTimeout(timer);
  }, [activeSlide, canPlay]);

  function changeSlide(direction) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      changeSlide(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return (
    <div
      ref={carousel}
      className="hero-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Sixtus Motors trucks and equipment"
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        if (event.pointerType !== 'touch' || event.target.closest('button, a')) return;
        touchStart.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const distanceX = event.clientX - start.x;
        const distanceY = event.clientY - start.y;
        if (Math.abs(distanceX) > 60 && Math.abs(distanceX) > Math.abs(distanceY)) {
          changeSlide(distanceX < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => { touchStart.current = null; }}
    >
      <div
        id="hero-current-slide"
        className="hero-carousel-slide"
        role="group"
        aria-roledescription="slide"
        aria-label={(activeSlide + 1) + ' of ' + slides.length + ': ' + slide.label}
      >
        <video
          key={slide.src}
          ref={video}
          className={'hero-img hero-video' + (slide.portrait ? ' hero-video-portrait' : '')}
          muted
          loop
          playsInline
          preload="metadata"
          poster={slide.poster}
          aria-label={slide.label + ' — supplied company video'}
          onError={() => setFailedSlide(activeSlide)}
        >
          <source src={slide.src} type="video/mp4" />
        </video>
        {failedSlide === activeSlide && (
          <p className="hero-video-error" role="status">
            This video could not load. Please try refreshing the page.
          </p>
        )}
      </div>
      <button
        type="button"
        className="hero-carousel-pause"
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? 'Play hero carousel' : 'Pause hero carousel'}
      </button>
    </div>
  );
}
