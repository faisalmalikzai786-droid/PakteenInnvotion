import { useEffect, useRef } from 'react';

export default function ReadingProgress({ targetRef }) {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = targetRef.current;
    if (!bar || !target) return undefined;

    let frame = 0;
    const update = () => {
      const rect = target.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const distance = target.offsetHeight - window.innerHeight;
      let progress = 0;
      if (distance <= 0) {
        progress = rect.bottom <= window.innerHeight && rect.top < window.innerHeight ? 1 : 0;
      } else {
        progress = (window.scrollY - top) / distance;
      }
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef]);

  return (
    <div className="article-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
