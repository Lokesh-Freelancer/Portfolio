import styles from "./TechMarquee.module.css";

const TECHS = [
  "Shopify", "React", "Next.js", "Node.js", "TypeScript", "PostgreSQL",
  "GraphQL", "Tailwind CSS", "Python", "Docker", "Git", "Figma"
];

export default function TechMarquee() {
  return (
    <div className={styles.marqueeSection}>
      <div className={styles.marquee}>
        <div className={styles.marqueeContent}>
          {TECHS.map((tech, i) => <span key={i}>{tech}</span>)}
          {/* Duplicate for seamless loop */}
          {TECHS.map((tech, i) => <span key={`dup-${i}`}>{tech}</span>)}
        </div>
      </div>
    </div>
  );
}
