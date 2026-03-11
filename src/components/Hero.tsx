import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";

const titles = [
  "Software Developer",
  "Frontend Developer",
  "Full Stack Developer",
  "CS Undergraduate",
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((i) => (i + 1) % titles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Subtle sunset background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sunset-red/10 blur-3xl" />
        <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-sunset-orange/10 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 w-72 h-72 rounded-full bg-sunset-yellow/10 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl flex flex-col-reverse lg:flex-row items-center gap-12 px-4 relative z-10">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-muted-foreground font-medium mb-2">Hello, I'm</p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Venkata Siva{" "}
            <span className="sunset-gradient-text">Rama Krishna</span>
          </h1>

          <div className="h-8 mb-6">
            <motion.p
              key={titleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-lg sm:text-xl font-medium text-primary"
            >
              {titles[titleIndex]}
            </motion.p>
          </div>

          <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Frontend-focused developer experienced in building responsive web
            applications using modern frameworks like React and Angular, with
            knowledge of scalable web architecture and AI-assisted development
            tools.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <a href="#projects">
              <Button className="sunset-gradient text-primary-foreground border-0 gap-2">
                <ArrowDown className="h-4 w-4" /> View Projects
              </Button>
            </a>
            <a href="/resume.pdf" download>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" /> Download Resume
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" className="gap-2">
                <Mail className="h-4 w-4" /> Contact Me
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full sunset-gradient p-1 sunset-glow-ring">
              <img
                src={profileImg}
                alt="Venkata Siva Rama Krishna"
                className="w-full h-full rounded-full object-cover bg-background"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
