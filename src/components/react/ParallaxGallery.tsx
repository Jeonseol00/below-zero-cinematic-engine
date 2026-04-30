import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useIsMobile } from '../../hooks/useIsMobile';

interface Product {
  name: string;
  slug: string;
  shortDesc: string;
  imageUrl: string;
  variants: string[];
}

interface Props {
  products: Product[];
}

function GalleryItem({ product, index }: { product: Product; index: number }) {
  const isMobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Disable parallax on mobile
  const y = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [-50, 50]);
  
  // Staggered layout based on even/odd index
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`gallery-item ${isEven ? 'layout-even' : 'layout-odd'}`}>
      <div className="gallery-image-container">
        <div className="image-container">
          <motion.img 
            style={{ y }}
            src={product.imageUrl} 
            alt={product.name}
            className="gallery-image"
          />
        </div>
      </div>
      
      <div className="gallery-content">
        <span className="gallery-index">0{index + 1}</span>
        <h3 className="gallery-title">{product.name}</h3>
        <p className="gallery-desc">{product.shortDesc}</p>
        
        <div className="gallery-variants">
          {product.variants.slice(0, 3).map((v) => (
            <span key={v} className="gallery-badge">{v}</span>
          ))}
          {product.variants.length > 3 && (
            <span className="gallery-badge badge-more">+{product.variants.length - 3}</span>
          )}
        </div>
        
        <a href={`/products/${product.slug}`} className="btn-magnetic-outline mt-6">
          <span>Lihat Detail Varian</span>
        </a>
      </div>
    </div>
  );
}

export default function ParallaxGallery({ products }: Props) {
  return (
    <section className="parallax-gallery">
      <div className="container">
        <div className="gallery-header">
          <span className="overline"><span className="gold-dot"></span> The Collection</span>
          <h2 className="gallery-main-title">Karya Artisan Kami.</h2>
        </div>

        <div className="gallery-list">
          {products.map((product, i) => (
            <GalleryItem key={product.slug} product={product} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        .parallax-gallery {
          padding: 120px 0;
          background-color: var(--color-surface); /* Pure warm white */
          color: #050B14;
        }

        .gallery-header {
          margin-bottom: 120px;
          text-align: center;
        }

        .gallery-main-title {
          font-size: clamp(3rem, 5vw, 4.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #050B14;
          margin-top: 16px;
        }

        .gallery-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 300px; /* Extreme negative space */
        }

        .gallery-list {
          display: flex;
          flex-direction: column;
          gap: 300px;
        }

        .gallery-item {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        /* Swap columns for odd items */
        .layout-odd .gallery-image-container {
          order: 2;
        }
        .layout-odd .gallery-content {
          order: 1;
          padding-left: 10%;
        }
        .layout-even .gallery-content {
          padding-right: 10%;
        }

        .gallery-image-container {
          width: 100%;
        }

        .image-container {
          width: 100%;
          aspect-ratio: 4/5; /* More elegant editorial ratio */
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .gallery-image {
          width: 100%;
          height: 120%; /* Taller than container to allow parallax travel */
          object-fit: cover;
          top: -10%;
          position: relative;
        }

        .gallery-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .gallery-index {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-gold-500);
          margin-bottom: 24px;
          font-weight: 600;
        }

        .gallery-title {
          font-size: clamp(2rem, 3vw, 3rem);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
          color: #050B14;
        }

        .gallery-desc {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-neutral-600);
          margin-bottom: 32px;
        }

        .gallery-variants {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .gallery-badge {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 6px 12px;
          border: 1px solid var(--color-neutral-200);
          border-radius: 100px;
          color: var(--color-neutral-600);
          font-weight: 600;
        }

        .badge-more {
          background: var(--color-neutral-100);
          border-color: transparent;
        }

        .btn-magnetic-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 32px;
          border: 1.5px solid #050B14;
          color: #050B14;
          border-radius: 100px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.875rem;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          margin-top: 40px;
        }
        
        .btn-magnetic-outline:hover {
          background: #050B14;
          color: white;
          transform: translateY(-4px);
        }

        @media (max-width: 768px) {
          .parallax-gallery {
            padding: 64px 0;
          }

          .gallery-header {
            margin-bottom: 48px;
          }

          .gallery-main-title {
            font-size: clamp(2rem, 6vw, 2.5rem);
          }

          .gallery-item {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .layout-odd .gallery-image-container,
          .layout-even .gallery-image-container {
            order: 1;
          }

          .layout-odd .gallery-content,
          .layout-even .gallery-content {
            order: 2;
            padding: 0;
          }

          .image-container {
            aspect-ratio: 16/10; /* Landscape for mobile */
            border-radius: 16px;
          }

          .gallery-list {
            gap: 64px; /* Much tighter on mobile */
          }

          .gallery-title {
            font-size: 1.5rem;
          }

          .gallery-desc {
            font-size: 1rem;
            margin-bottom: 16px;
          }

          .btn-magnetic-outline {
            width: 100%;
            text-align: center;
            margin-top: 24px;
          }
        }
      `}</style>
    </section>
  );
}
