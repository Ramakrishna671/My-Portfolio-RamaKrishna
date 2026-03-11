import { motion } from "framer-motion";
import { Code2, Layers, GitBranch, Cpu } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const stats = [
  { icon: Code2, label: "Projects Built", value: "8+" },
  { icon: Layers, label: "Technologies", value: "20+" },
  { icon: Cpu, label: "APIs Built", value: "10+" },
  { icon: GitBranch, label: "GitHub Repos", value: "15+" },
];

const About = () => (
  <SectionWrapper id="about">
    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
      About <span className="sunset-gradient-text">Me</span>
    </h2>
    <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12 leading-relaxed">
      I'm a frontend-focused software developer with experience building
      scalable web applications. I specialize in UI integration, performance
      optimization, and modern deployment workflows including CI/CD pipelines.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-6 text-center"
        >
          <s.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
          <p className="text-2xl font-bold font-heading">{s.value}</p>
          <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default About;
