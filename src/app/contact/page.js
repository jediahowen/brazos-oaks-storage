'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import CTAButton from '@/components/CTAButton';
import { trackContactSubmit } from '@/lib/analytics';
import { emailjsConfig, isEmailJSConfigured } from '@/lib/emailjs';
import styles from './page.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    unitSize: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    trackContactSubmit();

    // Check if EmailJS is configured
    if (!isEmailJSConfigured()) {
      setError('Email service is not configured. Please contact us using the phone or email below.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Initialize EmailJS with public key
      emailjs.init(emailjsConfig.publicKey);

      // Prepare template parameters
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Not provided',
        unit_size: formData.unitSize || 'Not specified',
        message: formData.message,
        to_email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'your@email.com', // Set in .env.local
      };

      // Send email via EmailJS
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams
      );

      // Success - show success message
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', unitSize: '', message: '' });
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Failed to send message. Please try again or contact us using the phone or email below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <section className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.badge}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            [Badge text]
          </div>
          <h1 className={styles.title}>[Page title]</h1>
          <p className={styles.subtitle}>
            [Page subtitle.]
          </p>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.info}>
              <h2 className={styles.sectionTitle}>[Contact section title]</h2>
              <div className={styles.contactItems}>
                <a href="#" className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>Phone</div>
                    <div className={styles.contactValue}>[Phone number]</div>
                  </div>
                </a>
                <a href="#" className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>Email</div>
                    <div className={styles.contactValue}>[Email address]</div>
                  </div>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className={styles.contactLabel}>Address</div>
                    <div className={styles.contactValue}>
                      [Address line 1]<br />
                      [City, State ZIP]
                    </div>
                  </div>
                </a>
              </div>

              <div className={styles.hours}>
                <h3 className={styles.hoursTitle}>[Hours title]</h3>
                <div className={styles.hoursList}>
                  <div className={styles.hourItem}>
                    <span>[Day 1]</span>
                    <span>[Time]</span>
                  </div>
                  <div className={styles.hourItem}>
                    <span>[Day 2]</span>
                    <span>[Time]</span>
                  </div>
                  <div className={styles.hourItem}>
                    <span>[Day 3]</span>
                    <span>[Time]</span>
                  </div>
                  <div className={styles.hourItem}>
                    <span>[Day 4]</span>
                    <span>[Time]</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.formContainer}>
              <h2 className={styles.sectionTitle}>[Form section title]</h2>
              {submitted ? (
                <div className={styles.success}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <p>[Success message]</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  {error && (
                    <div className={styles.error}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <p>{error}</p>
                    </div>
                  )}
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone" className={styles.label}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="unitSize" className={styles.label}>
                      Unit Size Interest
                    </label>
                    <select
                      id="unitSize"
                      name="unitSize"
                      value={formData.unitSize}
                      onChange={handleChange}
                      className={styles.input}
                    >
                      <option value="">Select a size</option>
                      <option value="5x5">5x5 (25 sq ft)</option>
                      <option value="5x10">5x10 (50 sq ft)</option>
                      <option value="10x10">10x10 (100 sq ft)</option>
                      <option value="10x15">10x15 (150 sq ft)</option>
                      <option value="10x20">10x20 (200 sq ft)</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      className={styles.textarea}
                    />
                  </div>
                  <button 
                    type="submit" 
                    className={styles.submitButton}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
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
          <CTAButton href="#">[Reserve CTA]</CTAButton>
        </div>
      </section>
    </>
  );
}

