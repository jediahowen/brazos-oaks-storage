import BookingEmbed from '@/components/BookingEmbed';
import CTAButton from '@/components/CTAButton';
import styles from './page.module.css';

export const metadata = {
  title: '[Reserve / Rent] - [Site Name]',
  description: '[Rent page description.]',
};

export default function Rent() {
  return (
    <>
      <section className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.badge}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            [Badge text]
          </div>
          <h1 className={styles.title}>[Page title]</h1>
          <p className={styles.subtitle}>
            [Page subtitle.]
          </p>
        </div>
      </section>

      <section className={styles.booking}>
        <div className={styles.container}>
          <BookingEmbed />
        </div>
      </section>

      <section className={styles.info}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3 className={styles.infoTitle}>[Card title 1]</h3>
              <p className={styles.infoText}>[Card description 1.]</p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <h3 className={styles.infoTitle}>[Card title 2]</h3>
              <p className={styles.infoText}>[Card description 2.]</p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className={styles.infoTitle}>[Card title 3]</h3>
              <p className={styles.infoText}>[Card description 3.]</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>[CTA title]</h2>
          <p className={styles.ctaText}>
            [CTA description.]
          </p>
          <div className={styles.ctaButtons}>
            <CTAButton href="#" variant="phone" size="lg">
              [Phone CTA]
            </CTAButton>
            <CTAButton href="/contact/" variant="secondary" size="lg">
              Contact Us
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

