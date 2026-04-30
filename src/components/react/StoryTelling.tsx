import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';

export default function StoryTelling() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Disable parallax on mobile
  const yImage = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["-10%", "10%"]);
  const opacityText = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], isMobile ? [1, 1, 1, 1] : [0, 1, 1, 0]);
  const yText = useTransform(scrollYProgress, [0.2, 0.8], isMobile ? [0, 0] : [50, -50]);

  return (
    <section ref={containerRef} className="storytelling-section">
      <div className="story-container">
        <motion.div 
          className="story-image-wrapper"
          style={{ y: yImage }}
        >
          {/* We use the dramatic croissant image here */}
          <img 
            src="/images/products/croissant-cinematic.png" 
            alt="The perfect croissant architecture" 
            className="story-image"
            loading="lazy"
          />
          <div className="story-image-overlay"></div>
        </motion.div>

        <motion.div 
          className="story-text-wrapper"
          style={{ opacity: opacityText, y: yText }}
        >
          <span className="story-overline"><span className="gold-dot"></span> The Architecture</span>
          <h2 className="story-title">L'artisanat<br/>Absolu.</h2>
          <p className="story-desc">
            Bukan sekadar dipanggang. Setiap lapisan menceritakan dedikasi pada presisi suhu, 
            lipatan <em>butter</em> rahasia, dan kesabaran tingkat master. Kami merekayasa tekstur 
            paling <em>flaky</em> yang pernah menyentuh palet Anda.
          </p>
        </motion.div>
      </div>

      <style>{`
        .storytelling-section {
          position: relative;
          /* Extreme negative space: 200vh ensures a very long scroll */
          height: 200vh; 
          background-color: #050B14;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .story-container {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .story-image-wrapper {
          position: absolute;
          width: 80vw;
          max-width: 1200px;
          height: 80vh;
          border-radius: 24px;
          overflow: hidden;
          opacity: 0.4; /* Keep it dark and moody */
        }

        .story-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.1); /* Prevent edge revealing during parallax */
        }

        .story-image-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 0%, #050B14 100%);
        }

        .story-text-wrapper {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 800px;
          padding: 0 24px;
        }

        .story-overline {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--color-gold-400);
          margin-bottom: 24px;
        }

        .gold-dot {
          width: 6px;
          height: 6px;
          background: var(--color-gold-400);
          border-radius: 50%;
        }

        .story-title {
          font-family: var(--font-heading);
          font-size: clamp(4rem, 8vw, 8rem);
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.04em;
          color: white;
          margin-bottom: 40px;
          text-transform: uppercase;
        }

        .story-desc {
          font-size: clamp(1.25rem, 2vw, 1.75rem);
          line-height: 1.6;
          color: var(--color-neutral-300);
          max-width: 600px;
          margin: 0 auto;
          text-shadow: 0 4px 24px rgba(0,0,0,0.8);
        }

        @media (max-width: 768px) {
          .storytelling-section {
            height: auto; /* Remove extreme scroll */
            min-height: 100vh;
          }

          .story-container {
            position: relative; /* Remove sticky */
            padding: 80px 20px;
          }

          .story-image-wrapper {
            width: 100%;
            height: 100%;
            border-radius: 0;
            opacity: 0.35;
          }

          .story-title {
            font-size: clamp(2.5rem, 12vw, 4rem);
            margin-bottom: 24px;
          }

          .story-desc {
            font-size: 1rem;
            line-height: 1.7;
          }

          .story-overline {
            font-size: 0.75rem;
            margin-bottom: 16px;
          }
        }
      `}</style>
    </section>
  );
}
