import Image from "next/image";
import styles from "./Projects.module.css";

const PROJECTS = [
  {
    title: "Shopify Product Automator",
    category: "Automation",
    description: "Enterprise-grade automation engine for bulk variant editing, pricing updates, and real-time inventory synchronization.",
    tech: ["Python", "GraphQL", "Node.js", "Redis"],
    image: "/projects/shopify-automator.png",
    size: "large"
  },
  {
    title: "Shopify Headless Store",
    category: "E-commerce",
    description: "High-performance storefront built with Hydrogen and Remix, delivering sub-second load times and custom checkout experiences.",
    tech: ["Hydrogen", "Remix", "React", "Tailwind"],
    image: "/projects/ecommerce-store.png",
    size: "large"
  },
  {
    title: "AI Notes App",
    category: "SaaS / AI",
    description: "Smart note-taking application with AI-powered summarization, tagging, and context-aware organization.",
    tech: ["Next.js", "OpenAI", "PostgreSQL", "TypeScript"],
    image: "/projects/ai-notes.png",
    size: "medium"
  },
  {
    title: "AI Chat App",
    category: "SaaS / AI",
    description: "Real-time AI customer support agent with custom knowledge base integration and sentiment analysis.",
    tech: ["React", "WebSockets", "OpenAI", "Node.js"],
    image: "/projects/ai-chat.png",
    link: "https://promptly-devgpt.vercel.app/",
    size: "medium"
  },
  {
    title: "Product Review App",
    category: "Shopify App",
    description: "Full-featured review management system with photo/video uploads and custom storefront widgets.",
    tech: ["Next.js", "Shopify API", "Prisma"],
    image: "/projects/review-app.png",
    size: "medium"
  },
  {
    title: "Shopify InstaFeed",
    category: "Shopify App",
    description: "Dynamic Instagram feed integration for Shopify stores with shoppable posts and real-time syncing.",
    tech: ["React", "Instagram API", "Redis"],
    image: "/projects/instafeed.png",
    size: "medium"
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <h2 className="section-title">Featured Work</h2>
        <p className={styles.sectionSubtitle}>A showcase of my expertise in Shopify ecosystems and AI-driven SaaS applications.</p>
        
        <div className={styles.bentoGrid}>
          {PROJECTS.map((project, index) => (
            <div key={index} className={`${styles.projectCard} ${styles[project.size]} glass`}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className={styles.projectImage}
                />
                <span className={styles.categoryBadge}>{project.category}</span>
                <div className={styles.overlay}>
                  <div className={styles.techStack}>
                    {project.tech.map((t, i) => (
                      <span key={i} className={styles.techTag}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.projectActions}>
                  <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className={styles.primaryLink}>Live Demo</a>
                  <a href="#" className={styles.secondaryLink}>Details</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
