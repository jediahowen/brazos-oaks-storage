import CTAButton from '@/components/CTAButton';
import FeatureCard from '@/components/FeatureCard';
import HostAwareHome from '@/components/HostAwareHome';
import { features } from '@/lib/data';
import styles from './page.module.css';

export const metadata = {
  title: '[Site Name] - [Tagline]',
  description: '[Home page description.]',
};

export default function Home() {
  return (
    <HostAwareHome>
      <>
      <section className={styles.hero}>
        <div className={styles.heroBackground} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            [Badge text]
          </div>
          <h1 className={styles.heroTitle}>
            [Your headline] <span className={styles.heroHighlight}>[Highlight]</span> [Rest of headline]
          </h1>
          <p className={styles.heroSubtitle}>
            [Subheadline or short description.]
          </p>
          <div className={styles.heroButtons}>
            <CTAButton href="#" size="lg">
              [Primary CTA]
            </CTAButton>
            <CTAButton href="#" variant="phone" size="lg">
              [Phone CTA]
            </CTAButton>
          </div>
        </div>
      </section>

      <section className={styles.stats}>
        <div className={styles.statsContainer}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>[Stat 1]</span>
            <span className={styles.statLabel}>[Label 1]</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>[Stat 2]</span>
            <span className={styles.statLabel}>[Label 2]</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>[Stat 3]</span>
            <span className={styles.statLabel}>[Label 3]</span>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>[Section title]</h2>
            <p className={styles.sectionSubtitle}>
              [Section subtitle.]
            </p>
          </div>
          <div className={styles.featuresGrid}>
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>[CTA headline]</h2>
          <p className={styles.ctaText}>
            [CTA description.]
          </p>
          <div className={styles.ctaButtons}>
            <CTAButton href="#" variant="secondary" size="lg" className={styles.ctaButtonWhite}>
              [CTA button]
            </CTAButton>
            <CTAButton href="/unit-sizes/" variant="outline" size="lg" className={styles.ctaButtonOutline}>
              View Unit Sizes
            </CTAButton>
          </div>
        </div>
      </section>

      <section className={styles.trust}>
        <div className={styles.container}>
          <div className={styles.trustGrid}>
            <div>
              <h2 className={styles.sectionTitle}>[Trust section title]</h2>
              <p className={styles.trustText}>
                [Trust section paragraph.]
              </p>
              <div className={styles.trustFeatures}>
                <div className={styles.trustFeature}>
                  <div className={styles.trustIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={styles.trustFeatureTitle}>[Feature title 1]</h4>
                    <p className={styles.trustFeatureText}>[Feature description 1.]</p>
                  </div>
                </div>
                <div className={styles.trustFeature}>
                  <div className={styles.trustIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={styles.trustFeatureTitle}>[Feature title 2]</h4>
                    <p className={styles.trustFeatureText}>[Feature description 2.]</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.trustImage}>
              <div className={styles.trustImagePlaceholder}>
                <div className={styles.trustImageIcon}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <p>[Image caption]</p>
                <p className={styles.trustImageSubtext}>[Location]</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </>
    </HostAwareHome>
  );
}

