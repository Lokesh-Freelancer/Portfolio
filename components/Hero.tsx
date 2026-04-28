import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.blobs}>
        <div className={`${styles.blob} ${styles.blob1}`}></div>
        <div className={`${styles.blob} ${styles.blob2}`}></div>
      </div>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.dot}></span>
            Available for new projects
          </div>
          <p className={styles.greeting}>Hi, I am</p>
          <h1 className={styles.name}>Lokesh Prajapati</h1>
          <h2 className={styles.title}>Building High-Converting <span>Shopify & SaaS Products</span></h2>
          <p className={styles.description}>
            Specialist in performance-first development. I bridge the gap between enterprise-grade 
            backend logic and user-centric frontend experiences to help your business scale.
          </p>
          <div className={styles.actions}>
            <a href="#contact" className={styles.primaryBtn}>Let's Talk</a>
            <a href="#projects" className={styles.secondaryBtn}>View Projects</a>
          </div>
        </div>


        <div className={styles.scrollIndicator}>
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
