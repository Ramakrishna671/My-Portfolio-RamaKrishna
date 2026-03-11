import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Send, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionWrapper from "./SectionWrapper";
import { toast } from "sonner";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const name = (form.elements.namedItem("from_name") as HTMLInputElement)?.value.trim();
    const email = (form.elements.namedItem("from_email") as HTMLInputElement)?.value.trim();
    const subject = (form.elements.namedItem("subject") as HTMLInputElement)?.value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value.trim();

    if (!name || !email || !subject || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email.");
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        "service_sw9t6vd",
        "template_4f6lwe2",
        formRef.current,
        "RJRNSxrJF7yhq1rQC"
      );
      toast.success("Message sent successfully!");
      formRef.current.reset();
    } catch {
      toast.error("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrapper id="contact">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-12">
        Get In <span className="sunset-gradient-text">Touch</span>
      </h2>

      <motion.form
        ref={formRef}
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 sm:p-8 max-w-xl mx-auto space-y-4"
      >
        <Input name="from_name" placeholder="Your Name" maxLength={100} required />
        <Input name="from_email" type="email" placeholder="Your Email" maxLength={255} required />
        <Input name="subject" placeholder="Subject" maxLength={200} required />
        <Textarea name="message" placeholder="Your Message" rows={5} maxLength={1000} required />
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="submit"
            disabled={loading}
            className="sunset-gradient text-primary-foreground border-0 gap-2 flex-1"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {loading ? "Sending..." : "Send Message"}
          </Button>
          <a href="/resume.pdf" download>
            <Button variant="outline" className="gap-2 w-full">
              <Download className="h-4 w-4" /> Download Resume
            </Button>
          </a>
        </div>
      </motion.form>
    </SectionWrapper>
  );
};

export default Contact;
