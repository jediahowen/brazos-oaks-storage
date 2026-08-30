import Image from 'next/image';
import {
  ADDRESS_FULL,
  BOOKING_URL,
  BRAND,
  CLIMATE_FAQ,
  CLIMATE_SIZES,
  EMAIL,
  MAPS_URL,
  MARKETING_SITE_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHAT_YOU_GET,
  getClimateJsonLd,
} from '@/lib/climate';
import styles from './ClimateLanding.module.css';

export default function ClimateLanding({ homeHref = '/' }) {
  const year = new Date().getFullYear();
  const jsonLd = getClimateJsonLd();

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href={homeHref} className={styles.logoLink}>
            <Image
              src="/images/logo.png"
              alt={BRAND}
              width={196}
              height={196}
              className={styles.logoImg}
              priority
            />
          </a>
          <nav className={styles.headerNav} aria-label="Book or call">
            <a href={PHONE_TEL} className={styles.headerPhone}>
              {PHONE_DISPLAY}
            </a>
            <a href={BOOKING_URL} className={styles.bookHeader}>
              Book
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <h1 className={styles.heroTitle}>
                Climate-controlled storage in Waco, TX from $100/mo
              </h1>
              <p className={styles.lede}>
                Climate-controlled storage in Waco starts at $100 a month.
              </p>
              <p className={styles.heroLine}>
                Drive-up climate units at 2932 W Elm Mott Dr. Reserve free. No
                long contract.
              </p>
              <p className={styles.heroLine}>
                Pull up to the door. Temperature stays 60–80°.
              </p>
              <div className={styles.ctaRow}>
                <a href={BOOKING_URL} className={styles.btnPrimary}>
                  Book
                </a>
                <a href={PHONE_TEL} className={styles.btnSecondary}>
                  Call {PHONE_DISPLAY}
                </a>
              </div>
              <p className={styles.napLine}>
                {ADDRESS_FULL} · 24/7 gate access
              </p>
            </div>
            <div className={styles.heroPhoto}>
              <Image
                src="/images/main-facility.png"
                alt="Brazos Oaks Storage drive-up climate buildings at 2932 W Elm Mott Dr, Waco, TX"
                fill
                priority
                sizes="(min-width: 1024px) 32rem, 100vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>

        <div className={styles.body}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What fits</h2>
            <p>
              Climate units here are drive-up. You don’t haul through a hallway.
            </p>
            <ul className={styles.sizeList}>
              {CLIMATE_SIZES.map((unit) => {
                if (unit.status === 'waitlist') {
                  return (
                    <li key={unit.id}>
                      <div className={styles.sizeWaitlist}>
                        <span>
                          <span className={styles.sizeLabel}>{unit.label}</span>
                          <span className={styles.sizeMeta}>
                            {' '}
                            · {unit.sqft} sq ft · {unit.fits}
                          </span>
                        </span>
                        <span className={styles.waitlistPrice}>
                          <span className={styles.sizePrice}>
                            ${unit.price}/mo
                          </span>
                          <span className={styles.waitlistBadge}>Waitlist</span>
                          <a href={unit.href} className={styles.notifyLink}>
                            Notify me
                          </a>
                        </span>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={unit.id}>
                    <a href={unit.href} className={styles.sizeLink}>
                      <span>
                        <span className={styles.sizeLabel}>{unit.label}</span>
                        <span className={styles.sizeMeta}>
                          {' '}
                          · {unit.sqft} sq ft · {unit.fits}
                        </span>
                      </span>
                      <span className={styles.sizePrice}>${unit.price}/mo</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className={styles.note}>
              Same lot also has drive-up without climate, from $75/mo.{' '}
              <a href={BOOKING_URL}>Book a non-climate unit</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What you get</h2>
            <ul className={styles.getList}>
              {WHAT_YOU_GET.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Where it is</h2>
            <p>
              Brazos Oaks Storage is at{' '}
              <a
                href={MAPS_URL}
                className={styles.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ADDRESS_FULL}
              </a>
              .
            </p>
            <p>
              North Waco / Elm Mott, north of Waco on I-35, off FM 308 / 933.
            </p>
            <p>
              This isn&apos;t a corporate facility. Family owned and managed from
              right next door.
            </p>
            <p>
              We also have a facility in Elm Mott called{' '}
              <a
                href="https://elmmottstorage.com"
                className={styles.inlineLink}
              >
                Oak Storage
              </a>
              . It&apos;s right by the racetrack.
            </p>
            <div className={styles.placePhoto}>
              <Image
                src="/images/drone.png"
                alt="Aerial of Brazos Oaks Storage on W Elm Mott Dr in North Waco / Elm Mott, TX"
                fill
                sizes="(min-width: 768px) 48rem, 100vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>How to rent</h2>
            <p>Book online. Pick a size. Reserve is free.</p>
            <p>You pay at move-in. No long contract.</p>
            <p>
              Your gate code is emailed after the reservation is confirmed.
            </p>
            <p>
              Standing at the gate? Call or text{' '}
              <a href={PHONE_TEL} className={styles.inlineLink}>
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Who it&apos;s for</h2>
            <p>
              You&apos;re storing furniture, photos, or electronics that hate
              Texas heat.
            </p>
            <p>
              You&apos;re between houses. Clearing a garage. Running a small
              business from a unit you can drive up to.
            </p>
            <p>
              You want climate and a door your truck can reach. No hallway.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>FAQ</h2>
            <dl className={styles.faqList}>
              {CLIMATE_FAQ.map((item) => (
                <div key={item.question} className={styles.faqItem}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.ready}>
            <h2 className={styles.sectionTitle}>Ready?</h2>
            <p>Reserve the unit. Then drive over.</p>
            <div className={styles.ctaRow}>
              <a href={BOOKING_URL} className={styles.btnPrimary}>
                Book
              </a>
              <a href={PHONE_TEL} className={styles.btnSecondary}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerBrand}>{BRAND}</p>
          <p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {ADDRESS_FULL}
            </a>
          </p>
          <p>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p className={styles.footerBook}>
            <a href={BOOKING_URL}>Book</a>
            <a href={PHONE_TEL}>Call {PHONE_DISPLAY}</a>
            <a href={MARKETING_SITE_URL}>brazosoaksstorage.com</a>
          </p>
          <p className={styles.copyright}>
            © {year} {BRAND}. {ADDRESS_FULL}.
          </p>
        </div>
      </footer>
    </div>
  );
}
