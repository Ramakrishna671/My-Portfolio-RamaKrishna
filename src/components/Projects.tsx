import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "./SectionWrapper";

const projects = [
  {
    title: "Enterprise Employee Management System",
    desc: "RBAC dashboards, employee onboarding, attendance tracking, activity logging with optimized MongoDB queries and Redis caching.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Redis", "Docker"],
    github: "https://github.com/Ramakrishna671/Enterprise-Employee-Management-System",
  },
  {
    title: "Estate Craft – Real Estate Platform",
    desc: "Property listing workflows, admin dashboards, indexed search optimization, and authentication supporting multiple user roles.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Ramakrishna671/Estate-Craft",
  },
  {
    title: "Full Stack Food Delivery Platform",
    desc: "Restaurant onboarding, order lifecycle management, payment simulation and Redis caching for high-frequency order APIs.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Redis"],
    github: "https://github.com/Ramakrishna671/Food-Delivery-Platform",
  },
  {
    title: "Fraud Detection Analysis",
    desc: "Machine learning project focused on identifying fraudulent activity patterns using data analysis and predictive modeling.",
    tech: ["Python", "ML", "Data Analysis"],
    github: "https://github.com/Ramakrishna671/Fraud-Detection-Analysis",
  },
  {
    title: "Sports Tracker with AI Insights",
    desc: "AI-assisted sports analytics platform that tracks performance metrics and generates insights for training and analysis.",
    tech: ["AI", "Analytics", "Python"],
    github: "https://github.com/Ramakrishna671/Sports-Tracker-AI",
  },
  {
    title: "ADR Prediction",
    desc: "Machine learning project that predicts adverse drug reactions using biomedical datasets and predictive models.",
    tech: ["Python", "ML", "Biomedical"],
    github: "https://github.com/Ramakrishna671/ADR-Prediction",
  },
  {
    title: "Seed Data for Asana RL Environment",
    desc: "Dataset generation tool used for reinforcement learning workflows and automation experiments.",
    tech: ["RL", "Data Generation"],
    github: "https://github.com/Ramakrishna671/Seed-Data-Asana-RL",
  },
  {
    title: "RealEstate Phase 1 – Group Project",
    desc: "Collaborative real estate application prototype focusing on property data management and user workflows.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/Ramakrishna671/RealEstate-Phase1",
  },
];

const Projects = () => (
  <SectionWrapper id="projects">
    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-12">
      Featured <span className="sunset-gradient-text">Projects</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="glass-card p-6 group hover:shadow-lg hover:-translate-y-1 hover:border-primary/20 transition-all duration-300"
        >
          <h3 className="font-heading font-semibold text-lg mb-2">{p.title}</h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {p.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Github className="h-4 w-4" /> Code
              </Button>
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default Projects;
