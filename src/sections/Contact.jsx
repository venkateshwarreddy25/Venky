import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate send (replace with EmailJS or backend integration)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('done');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.sectionTag}>Contact</div>
          <h2 className={styles.heading}>
            Let's Build<br />
            <span className={styles.accent}>Something Great</span>
          </h2>
          <p className={styles.sub}>
            I'm actively looking for internship and full-time opportunities.
            Whether you have a project idea, a job offer, or just want to connect — I'd love to hear from you!
          </p>

          <div className={styles.contactItems}>
            {[
              {
                icon: '✉️',
                label: 'Email',
                value: 'mvreddy052005@gmail.com',
                href: 'mailto:mvreddy052005@gmail.com',
              },
              {
                icon: '📱',
                label: 'Phone',
                value: '+91-8317527369',
                href: 'tel:+918317527369',
              },
              {
                icon: '💼',
                label: 'LinkedIn',
                value: 'muduganti-venkateshwar-reddy',
                href: 'https://linkedin.com/in/muduganti-venkateshwar-reddy',
              },
              {
                icon: '🐙',
                label: 'GitHub',
                value: 'venkateshwarreddy25',
                href: 'https://github.com/venkateshwarreddy25',
              },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={styles.contactItem}>
                <span className={styles.contactIcon}>{c.icon}</span>
                <div>
                  <div className={styles.contactLabel}>{c.label}</div>
                  <div className={styles.contactValue}>{c.value}</div>
                </div>
                <span className={styles.arrow}>→</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          {status === 'done' ? (
            <div className={styles.success}>
              <span className={styles.successIcon}>✅</span>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. I'll get back to you as soon as possible!</p>
              <button className={styles.resetBtn} onClick={() => setStatus('idle')}>
                Send Another
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <h3 className={styles.formTitle}>Send a Message</h3>

              <div className={styles.field}>
                <label className={styles.label}>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Venkateshwar Reddy"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="I'd love to work with you on..."
                  className={styles.textarea}
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <span className={styles.spinner} />
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
