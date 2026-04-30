import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';

export default function CinematicHero() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effects — disabled on mobile for performance
  const yText = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], isMobile ? [1, 1] : [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], isMobile ? [1, 1] : [1, 1.15]);
  const yImage = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [0, 100]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 40, damping: 15 }
    },
  };

  return (
    <section ref={containerRef} className="cinematic-hero">
      {/* Background with noise texture and subtle gradient orb */}
      <div className="hero-bg">
        <div className="hero-orb"></div>
        <div className="hero-noise"></div>
      </div>

      <div className="container hero-inner">
        <motion.div 
          className="hero-content-wrapper"
          style={{ y: yText, opacity: opacityText }}
        >
          <motion.div 
            className="hero-text"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={item} className="hero-overline">
              <span className="gold-dot"></span> B2B Bakery Manufacture
            </motion.p>
            
            <motion.h1 variants={item} className="hero-title-display">
              Elevasi <span className="text-italic-gold">Seni</span>
              <br />
              <span className="text-indent">Baking Anda.</span>
            </motion.h1>

            <motion.p variants={item} className="hero-desc">
              Mahakarya pastry dan donat berskala industri. Diproduksi dengan mentega premium, dibekukan seketika, disajikan hangat di outlet Anda.
            </motion.p>

            <motion.div variants={item} className="hero-cta-group">
              <a href="/contact" className="btn-magnetic">
                <span>Konsultasi Kemitraan</span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Parallax Image / Graphic element */}
        <div className="hero-visual">
           <motion.div 
              className="parallax-img-container"
              style={{ scale: scaleImage, y: yImage }}
            >
              <img 
                src="/images/products/croissant.png" 
                alt="Artisan Croissant" 
                className="floating-croissant"
              />
              <div className="glass-badge">
                <span className="badge-value">45K</span>
                <span className="badge-label">Kapasitas Harian</span>
              </div>
           </motion.div>
        </div>
      </div>

      {/* Embedded Styles for this island */}
      <style>{`
        .cinematic-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background-color: #050B14; /* Deep, almost black navy */
          color: white;
          padding-top: 120px;
          padding-bottom: 240px;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .hero-orb {
          position: absolute;
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(201, 149, 45, 0.15) 0%, transparent 70%);
          top: -200px;
          right: -200px;
          border-radius: 50%;
          filter: blur(60px);
          animation: orbFloat 20s ease-in-out infinite alternate;
        }

        .hero-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.03;
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        .hero-inner {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 0.8fr;
          gap: 64px;
          align-items: center;
          width: 100%;
        }

        .hero-overline {
          font-family: var(--font-heading);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--color-neutral-400);
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
        }

        .gold-dot {
          width: 8px;
          height: 8px;
          background: var(--color-gold-400);
          border-radius: 50%;
          box-shadow: 0 0 12px var(--color-gold-400);
        }

        .hero-title-display {
          font-size: clamp(3.5rem, 8vw, 6.5rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.04em;
          margin-bottom: 40px;
          color: white;
        }

        .text-italic-gold {
          font-family: 'DM Sans', serif;
          font-style: italic;
          font-weight: 400;
          color: var(--color-gold-400);
        }

        .text-indent {
          display: block;
          padding-left: 12%;
        }

        .hero-desc {
          font-size: 1.25rem;
          line-height: 1.8;
          color: var(--color-neutral-400);
          max-width: 500px;
          margin-bottom: 56px;
        }

        .btn-magnetic {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 20px 40px;
          background: white;
          color: #050B14;
          border-radius: 100px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .btn-magnetic:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 32px rgba(255, 255, 255, 0.2);
        }

        .hero-visual {
          position: relative;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .parallax-img-container {
          position: relative;
          width: 100%;
          max-width: 500px;
          aspect-ratio: 1;
        }

        .floating-croissant {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 24px;
          filter: drop-shadow(0 40px 60px rgba(0,0,0,0.6));
          animation: floatSlow 8s ease-in-out infinite;
        }

        .glass-badge {
          position: absolute;
          bottom: 10%;
          left: -10%;
          background: rgba(5, 11, 20, 0.25);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 24px 32px;
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          animation: floatSlow 6s ease-in-out infinite reverse;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .badge-value {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--color-gold-400);
          line-height: 1;
        }

        .badge-label {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.9);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          text-shadow: 0 2px 4px rgba(0,0,0,0.5);
          font-weight: 500;
        }

        @keyframes orbFloat {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-10%, 10%) scale(1.2); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @media (max-width: 768px) {
          .cinematic-hero {
            min-height: auto;
            padding-top: 100px;
            padding-bottom: 80px;
          }

          .hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }

          .hero-overline {
            justify-content: center;
            font-size: 0.75rem;
            margin-bottom: 20px;
          }

          .hero-title-display {
            font-size: clamp(2.5rem, 10vw, 3.5rem);
            margin-bottom: 24px;
          }

          .text-indent {
            padding-left: 0;
          }

          .hero-desc {
            font-size: 1rem;
            margin-inline: auto;
            margin-bottom: 32px;
          }

          .btn-magnetic {
            width: 100%;
            padding: 18px 32px;
            justify-content: center;
          }

          .hero-visual {
            order: -1; /* Image first on mobile */
          }

          .parallax-img-container {
            max-width: 280px;
            margin: 0 auto;
          }

          .floating-croissant {
            animation: none; /* Save battery */
          }

          .glass-badge {
            left: 50%;
            transform: translateX(-50%);
            bottom: -16px;
            animation: none;
            padding: 16px 24px;
          }

          .badge-value {
            font-size: 1.75rem;
          }

          .badge-label {
            font-size: 0.7rem;
          }

          .hero-orb {
            width: 400px;
            height: 400px;
            top: -100px;
            right: -100px;
          }
        }
      `}</style>
    </section>
  );
}
