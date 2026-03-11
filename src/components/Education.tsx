import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const education = [
  {
    school: "Indian Institute of Information Technology, Sri City",
    degree: "B.Tech in Computer Science",
    years: "2022 – 2026",
    courses: ["Data Structures", "Operating Systems", "Computer Networks", "DBMS", "Distributed Systems"],
  },
  {
    school: "Tirumala Junior College",
    degree: "Intermediate",
    years: "2020 – 2022",
  },
  {
    school: "ZPPHS Government School",
    degree: "Secondary Education",
    years: "2012 – 2020",
  },
];

const Education = () => (
  <SectionWrapper id="education">
    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-12">
      <span className="sunset-gradient-text">Education</span>
    </h2>

    <div className="relative max-w-2xl mx-auto">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

      {education.map((e, i) => (
        <motion.div
          key={e.school}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="relative pl-16 pb-10 last:pb-0"
        >
          <div className="absolute left-3.5 top-1 w-5 h-5 rounded-full sunset-gradient flex items-center justify-center">
            <GraduationCap className="h-3 w-3 text-primary-foreground" />
          </div>
          <div className="glass-card p-5">
            <p className="text-xs text-primary font-semibold mb-1">{e.years}</p>
            <h3 className="font-heading font-semibold">{e.school}</h3>
            <p className="text-sm text-muted-foreground">{e.degree}</p>
            {e.courses && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {e.courses.map((c) => (
                  <span key={c} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default Education;
