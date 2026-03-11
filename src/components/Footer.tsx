import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/Ramakrishna671", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:ramakrishna@email.com", label: "Email" },
];

const Footer = () => (
  <footer className="relative">
    {/* Sunset gradient divider */}
    <div className="h-px sunset-gradient" />

    <div className="container mx-auto max-w-6xl py-10 px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-heading font-bold text-lg sunset-gradient-text">
            Venkata Siva Rama Krishna
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Software Developer & CS Undergraduate
          </p>
        </div>

        <div className="flex gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-secondary text-secondary-foreground hover:text-primary transition-colors"
              aria-label={s.label}
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8">
        © {new Date().getFullYear()} Venkata Siva Rama Krishna. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
