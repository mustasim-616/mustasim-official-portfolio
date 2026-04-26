import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const SplitText = ({
  text = '',
  className = '',
  delay = 100,
  animationFrom = { opacity: 0, transform: 'translate3d(0,40px,0)' },
  animationTo = { opacity: 1, transform: 'translate3d(0,0,0)' },
  easing = 'power2.out',
  threshold = 0.1,
  rootMargin = '0px',
  onLetterAnimationComplete,
}) => {
  const [visible, setVisible] = useState(false);
  const letters = text.split('');
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!visible) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        containerRef.current.querySelectorAll('.split-letter'),
        animationFrom,
        {
          ...animationTo,
          delay: delay / 1000,
          duration: 0.6,
          ease: easing,
          stagger: 0.05,
          onComplete: onLetterAnimationComplete,
        }
      );
    }, containerRef);

    return () => context.revert();
  }, [visible, delay, animationFrom, animationTo, easing, onLetterAnimationComplete]);

  return (
    <p
      ref={containerRef}
      className={`split-parent ${className}`}
      style={{ display: 'inline-block', overflow: 'hidden' }}
    >
      {letters.map((letter, index) => (
        <span
          key={index}
          className="split-letter"
          style={{ display: 'inline-block', minWidth: letter === ' ' ? '0.3em' : 'auto' }}
        >
          {letter}
        </span>
      ))}
    </p>
  );
};

export default SplitText;