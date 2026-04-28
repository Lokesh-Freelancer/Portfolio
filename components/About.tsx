import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className={styles.grid}>
          <div className={styles.bio}>
            <p className={styles.lead}>
              Passionate Full Stack Developer with over <strong>4.5+ years of experience</strong> 
              in building high-performance digital products.
            </p>
            <p>
              My journey started with a fascination for how things work on the web, 
              which evolved into a career specializing in <strong>Shopify ecosystems and SaaS architectures</strong>. 
              I don't just write code; I build solutions that drive business value.
            </p>
            
            <div className={styles.focusGrid}>
              <div className={styles.focusCard}>
                <div className={styles.focusIcon}>⚡</div>
                <h4>Performance</h4>
                <p>Fast-loading apps that convert better.</p>
              </div>
              <div className={styles.focusCard}>
                <div className={styles.focusIcon}>🛍️</div>
                <h4>Shopify</h4>
                <p>Custom apps and high-end storefronts.</p>
              </div>
              <div className={styles.focusCard}>
                <div className={styles.focusIcon}>🏗️</div>
                <h4>Scalability</h4>
                <p>SaaS architectures that grow with you.</p>
              </div>
            </div>
          </div>

          <div className={styles.experienceSide}>
            <div className={`${styles.expCard} glass`}>
              <span className={styles.expNumber}>4.5+</span>
              <span className={styles.expText}>Years of Engineering Experience</span>
            </div>
            <div className={styles.statsGroup}>
              <div className={`${styles.smallStat} glass`}>
                <span className={styles.statVal}>50+</span>
                <span className={styles.statLab}>Projects Delivered</span>
              </div>
              <div className={`${styles.smallStat} glass`}>
                <span className={styles.statVal}>10+</span>
                <span className={styles.statLab}>SaaS Apps Built</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
