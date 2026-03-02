import Link from 'next/link';
import styles from './Footer.module.css';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/unit-sizes/', label: 'Unit Sizes' },
  { href: '#', label: 'Reserve Online' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/about/', label: 'About Us' },
  { href: '/contact/', label: 'Contact' },
];

const hours = [
  { day: '[Day 1]', time: '[Time]' },
  { day: '[Day 2]', time: '[Time]' },
  { day: '[Day 3]', time: '[Time]' },
  { day: '[Day 4]', time: '[Time]' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.logoText}>
                <span className={styles.logoTitle}>[Site Name]</span>
                <span className={styles.logoSubtitle}>[Tagline]</span>
              </div>
            </div>
            <p className={styles.description}>
              [Short site description.]
            </p>
            <div className={styles.contact}>
              <a href="#" className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>[Phone number]</span>
              </a>
              <a href="#" className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>[Email address]</span>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>[Address line 1]<br />[City, State ZIP]</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.sectionTitle}>Quick Links</h3>
            <ul className={styles.links}>
              {quickLinks.map((link) => {
                const isExternal = link.href.startsWith('http');
                if (isExternal) {
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={styles.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                }
                return (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={styles.sectionTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              [Hours title]
            </h3>
            <ul className={styles.hours}>
              {hours.map((item) => (
                <li key={item.day} className={styles.hourItem}>
                  <span className={styles.hourDay}>{item.day}</span>
                  <span className={styles.hourTime}>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} [Site Name]. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

