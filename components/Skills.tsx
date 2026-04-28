import styles from "./Skills.module.css";

const SKILLS = [
  { name: "React / Next.js", level: "Expert" },
  { name: "Shopify / Liquid", level: "Expert" },
  { name: "Node.js", level: "Advanced" },
  { name: "Tailwind CSS", level: "Expert" },
  { name: "TypeScript", level: "Advanced" },
  { name: "Python", level: "Intermediate" },
  { name: "PostgreSQL", level: "Advanced" },
  { name: "GraphQL", level: "Advanced" }
];

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>
        <p className={styles.sectionSubtitle}>A specialized toolset for modern web engineering and e-commerce.</p>
        
        <div className={styles.categoriesGrid}>
          <div className={`${styles.categoryBox} glass`}>
            <h3>Frontend Engineering</h3>
            <div className={styles.skillsList}>
              <span>React / Next.js</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
              <span>Redux / Zustand</span>
            </div>
          </div>

          <div className={`${styles.categoryBox} glass`}>
            <h3>E-commerce (Shopify)</h3>
            <div className={styles.skillsList}>
              <span>Liquid</span>
              <span>Shopify API / GraphQL</span>
              <span>Theme Development</span>
              <span>App Development</span>
            </div>
          </div>

          <div className={`${styles.categoryBox} glass`}>
            <h3>Backend & DevOps</h3>
            <div className={styles.skillsList}>
              <span>Node.js</span>
              <span>Python / Django</span>
              <span>PostgreSQL</span>
              <span>Docker / Git</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
