"use client";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className={styles.sectionSubtitle}>Have a project in mind? Let's build something extraordinary.</p>
        
        <div className={styles.grid}>
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <h3>Let's collaborate</h3>
              <p>I'm currently available for freelance work and full-time opportunities. If you're looking for a developer who values quality and performance, let's talk.</p>
              
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialIcon} title="GitHub">GH</a>
                <a href="#" className={styles.socialIcon} title="LinkedIn">LI</a>
                <a href="#" className={styles.socialIcon} title="Twitter">TW</a>
                <a href="#" className={styles.socialIcon} title="Instagram">IG</a>
              </div>
            </div>

            <div className={styles.emailCard}>
              <span className={styles.label}>Direct Email</span>
              <a href="mailto:hello@lokesh.dev" className={styles.emailValue}>hello@lokesh.dev</a>
            </div>
          </div>
          
          <form className={`${styles.form} glass`} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label>Name</label>
                <input type="text" placeholder="Lokesh Prajapati" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Email</label>
                <input type="email" placeholder="lokesh@example.com" required />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <label>Subject</label>
              <input type="text" placeholder="Project Inquiry" required />
            </div>
            <div className={styles.inputGroup}>
              <label>Message</label>
              <textarea rows={5} placeholder="Tell me about your project goals..." required></textarea>
            </div>
            <button type="submit" className={styles.submitBtn}>
              Send Message
              <span>→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
