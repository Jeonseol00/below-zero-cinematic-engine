import { motion, AnimatePresence } from 'framer-motion';
import { useInquiryForm } from '../../application/useInquiryForm';
import type { InquiryProductCategory } from '../../domain/inquiry/types';
import { useState } from 'react';

const PRODUCT_CATEGORIES: { id: InquiryProductCategory; label: string }[] = [
  { id: 'croissant', label: 'Croissant / Pastry' },
  { id: 'donut', label: 'Gourmet Donut' },
  { id: 'salt-bread', label: 'Korean Salt Bread' },
  { id: 'custom', label: 'Custom R&D' }
];

export default function CinematicInquiryForm() {
  const {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    submitError,
    updateField,
    toggleProductInterest,
    handleSubmit,
  } = useInquiryForm();

  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section className="inquiry-section" id="kemitraan">
      <div className="container">
        <div className="inquiry-grid">
          
          {/* Left Side: Cinematic Copywriting */}
          <div className="inquiry-copy">
            <span className="overline"><span className="gold-dot"></span> B2B Partnership</span>
            <h2 className="editorial-title">Let's Bake<br/>The Future.</h2>
            <p className="inquiry-desc">
              Dari volume puluhan hingga ribuan per hari, kami merekayasa skalabilitas tanpa mengorbankan kualitas artisan. 
              Ceritakan visi F&B Anda, dan <em>Master Baker</em> kami akan menyesuaikan solusinya.
            </p>
            
            <div className="contact-info mt-12">
              <div className="info-item">
                <span className="info-label">Direct Hotline</span>
                <span className="info-value">+62 812 3456 7890</span>
              </div>
              <div className="info-item">
                <span className="info-label">HQ Office</span>
                <span className="info-value">SCBD, Jakarta Selatan</span>
              </div>
            </div>
          </div>

          {/* Right Side: The Form */}
          <div className="inquiry-form-wrapper">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="success-state"
                >
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <h3>Inkuiri Diterima.</h3>
                  <p>Tim B2B Consultant Below Zero akan menghubungi Anda dalam waktu 1x24 jam untuk mendiskusikan kemitraan elit ini.</p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  onSubmit={handleSubmit}
                  className="cinematic-form"
                >
                  {/* Row: Name & Company */}
                  <div className="form-row">
                    <motion.div variants={itemVariants} className={`form-group ${errors.has('name') ? 'has-error' : ''}`}>
                      <label htmlFor="name" className={focusedField === 'name' || formData.name ? 'float' : ''}>Nama Lengkap</label>
                      <input 
                        type="text" 
                        id="name"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div className="animated-border"></div>
                      {errors.has('name') && <span className="error-msg">{errors.get('name')}</span>}
                    </motion.div>

                    <motion.div variants={itemVariants} className={`form-group ${errors.has('company') ? 'has-error' : ''}`}>
                      <label htmlFor="company" className={focusedField === 'company' || formData.company ? 'float' : ''}>Nama Perusahaan / Brand</label>
                      <input 
                        type="text" 
                        id="company"
                        value={formData.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        onFocus={() => setFocusedField('company')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div className="animated-border"></div>
                      {errors.has('company') && <span className="error-msg">{errors.get('company')}</span>}
                    </motion.div>
                  </div>

                  {/* Row: Email & Phone */}
                  <div className="form-row">
                    <motion.div variants={itemVariants} className={`form-group ${errors.has('email') ? 'has-error' : ''}`}>
                      <label htmlFor="email" className={focusedField === 'email' || formData.email ? 'float' : ''}>Email Profesional</label>
                      <input 
                        type="email" 
                        id="email"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div className="animated-border"></div>
                      {errors.has('email') && <span className="error-msg">{errors.get('email')}</span>}
                    </motion.div>

                    <motion.div variants={itemVariants} className={`form-group ${errors.has('phone') ? 'has-error' : ''}`}>
                      <label htmlFor="phone" className={focusedField === 'phone' || formData.phone ? 'float' : ''}>Nomor WhatsApp</label>
                      <input 
                        type="tel" 
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <div className="animated-border"></div>
                      {errors.has('phone') && <span className="error-msg">{errors.get('phone')}</span>}
                    </motion.div>
                  </div>

                  {/* Pills: Product Interest */}
                  <motion.div variants={itemVariants} className="form-group pill-group mt-6">
                    <span className="group-label">Kategori Produk yang Diminati</span>
                    <div className="pill-container">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleProductInterest(cat.id)}
                          className={`pill-btn ${formData.productInterest.includes(cat.id) ? 'active' : ''}`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                    {errors.has('productInterest') && <span className="error-msg block mt-2">{errors.get('productInterest')}</span>}
                  </motion.div>

                  {/* Message */}
                  <motion.div variants={itemVariants} className={`form-group textarea-group mt-12 ${errors.has('message') ? 'has-error' : ''}`}>
                    <label htmlFor="message" className={focusedField === 'message' || formData.message ? 'float' : ''}>Jelaskan Kebutuhan Anda (Volume, Tipe Outlet, dll)</label>
                    <textarea 
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                    ></textarea>
                    {/* No animated border for textarea, using full border focus state instead */}
                    {errors.has('message') && <span className="error-msg">{errors.get('message')}</span>}
                  </motion.div>

                  {submitError && (
                    <motion.div variants={itemVariants} className="global-error">
                      {submitError}
                    </motion.div>
                  )}

                  <motion.div variants={itemVariants} className="form-action mt-8">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-magnetic-solid w-full"
                    >
                      <span>{isSubmitting ? 'Mengirim...' : 'Kirim Inkuiri Kemitraan'}</span>
                    </button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .inquiry-section {
          padding: 120px 0;
          background-color: var(--color-surface);
          position: relative;
          overflow: hidden;
        }

        .inquiry-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: start;
        }

        .editorial-title {
          font-family: var(--font-heading);
          font-size: clamp(3rem, 5vw, 4.5rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.04em;
          color: #050B14;
          margin-top: 16px;
          margin-bottom: 32px;
        }

        .inquiry-desc {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-neutral-600);
        }

        .contact-info {
          display: flex;
          gap: 40px;
        }

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .info-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-neutral-400);
          font-weight: 600;
        }

        .info-value {
          font-family: var(--font-heading);
          font-weight: 600;
          color: #050B14;
        }

        /* Form Styles - Elite Material Design */
        .inquiry-form-wrapper {
          background: white;
          padding: 64px;
          border-radius: 24px;
          box-shadow: 0 24px 64px rgba(5, 11, 20, 0.05);
          border: 1px solid var(--color-neutral-100);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          margin-bottom: 32px;
        }

        .mt-6 { margin-top: 24px; }
        .mt-8 { margin-top: 32px; }
        .mt-12 { margin-top: 48px; }

        .form-group {
          position: relative;
        }

        .form-group label {
          position: absolute;
          top: 16px;
          left: 0;
          font-size: 1rem;
          color: var(--color-neutral-400);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }

        .form-group label.float {
          top: -12px;
          font-size: 0.75rem;
          color: var(--color-primary);
          font-weight: 600;
        }

        .form-group input {
          width: 100%;
          padding: 16px 0 8px 0;
          background: transparent;
          border: none;
          border-bottom: 1px solid var(--color-neutral-200);
          font-size: 1rem;
          color: #050B14;
          outline: none;
          transition: border-color 0.3s ease;
        }

        .form-group textarea {
          width: 100%;
          padding: 16px;
          background: #F8FAFC; /* Subtle background for textarea */
          border: 1px solid var(--color-neutral-200);
          border-radius: 12px;
          font-size: 1rem;
          color: #050B14;
          outline: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          resize: none;
          height: 120px;
        }
        
        .form-group textarea:focus {
          border-color: var(--color-gold-400);
          box-shadow: 0 0 0 4px rgba(201, 149, 45, 0.1);
        }

        /* Adjust label position for textarea */
        .form-group.textarea-group label {
          top: 16px;
          left: 16px;
          background: transparent;
          padding: 0 4px;
        }

        .form-group.textarea-group label.float {
          top: -10px;
          left: 12px;
          background: white; /* Cover the border */
        }

        .animated-border {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: var(--color-gold-400);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .form-group input:focus ~ .animated-border {
          width: 100%;
        }

        .has-error input {
          border-bottom-color: #ef4444;
        }
        
        .has-error textarea {
          border-color: #ef4444;
        }

        .error-msg {
          position: absolute;
          bottom: -20px;
          left: 0;
          font-size: 0.75rem;
          color: #ef4444;
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }

        /* Pill Buttons */
        .group-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: #050B14;
          margin-bottom: 16px;
        }

        .pill-container {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .pill-btn {
          padding: 10px 20px;
          border-radius: 100px;
          border: 1px solid var(--color-neutral-200);
          background: transparent;
          color: var(--color-neutral-600);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .pill-btn:hover {
          border-color: #050B14;
          color: #050B14;
        }

        .pill-btn.active {
          background: #050B14;
          border-color: #050B14;
          color: white;
        }

        .btn-magnetic-solid {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px 32px;
          background: #050B14;
          color: white;
          border-radius: 100px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1rem;
          border: none;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }

        .btn-magnetic-solid:hover:not(:disabled) {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(5, 11, 20, 0.2);
        }

        .btn-magnetic-solid:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* Success State */
        .success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 40px 0;
        }

        .success-icon {
          width: 80px;
          height: 80px;
          background: #050B14;
          color: var(--color-gold-400);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .success-icon svg {
          width: 40px;
          height: 40px;
        }

        .success-state h3 {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 16px;
          color: #050B14;
        }

        .success-state p {
          color: var(--color-neutral-600);
          line-height: 1.6;
        }

        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }

        @media (max-width: 768px) {
          .inquiry-section {
            padding: 64px 0;
          }

          .inquiry-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .editorial-title {
            font-size: clamp(2rem, 8vw, 2.5rem);
            margin-bottom: 16px;
          }

          .inquiry-desc {
            font-size: 1rem;
          }

          .contact-info {
            flex-direction: column;
            gap: 16px;
          }

          .inquiry-form-wrapper {
            padding: 32px 20px;
            border-radius: 16px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 28px;
            margin-bottom: 28px;
          }

          .pill-container {
            gap: 8px;
          }

          .pill-btn {
            font-size: 0.8rem;
            padding: 8px 16px;
          }

          .btn-magnetic-solid {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
