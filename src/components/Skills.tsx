import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const categories = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Go", "SQL", "Java"],
  },
  {
    title: "Frontend",
    skills: ["React", "Angular", "Vue", "Redux", "Tailwind CSS", "Responsive Web Dev", "UI/UX Integration"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Flask", "REST APIs", "GraphQL", "Microservices"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "CI/CD", "Git", "Cloud Hosting"],
  },
  {
    title: "GenAI & Automation",
    skills: ["AI Agents", "Workflow Automation", "AI-assisted Dev Tools"],
  },
];

const Skills = () => (
  <SectionWrapper id="skills">
    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-12">
      Technical <span className="sunset-gradient-text">Skills</span>
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((cat, ci) => (
        <motion.div
          key={cat.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: ci * 0.08 }}
          className="glass-card p-6"
        >
          <h3 className="font-heading font-semibold text-lg mb-4 sunset-gradient-text">
            {cat.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((s) => (
              <span
                key={s}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default Skills;
