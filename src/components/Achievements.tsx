import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const achievements = [
  { title: "Flipkart GRiD 5.0", desc: "Qualified for national level engineering challenge." },
  { title: "Deloitte Virtual Experience", desc: "Practiced enterprise backend architecture workflows." },
  { title: "IIT Madras Research Conference", desc: "Participated in applied systems research exposure." },
];

const leadership = [
  { title: "Team Lead – Estate Craft", desc: "Managed sprint planning and backend reviews for a 3-member team." },
  { title: "Ground Team Co-Lead – Abhisarga Fest", desc: "Coordinated cross-functional logistics execution." },
];

const Achievements = () => (
  <SectionWrapper id="achievements">
    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-12">
      Achievements & <span className="sunset-gradient-text">Leadership</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div>
        <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" /> Achievements
        </h3>
        <div className="space-y-4">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-4"
            >
              <h4 className="font-semibold text-sm">{a.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" /> Leadership
        </h3>
        <div className="space-y-4">
          {leadership.map((l, i) => (
            <motion.div
              key={l.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-4"
            >
              <h4 className="font-semibold text-sm">{l.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{l.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default Achievements;
