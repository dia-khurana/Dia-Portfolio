import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary w-fit text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for Opportunities
            </div>

            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-medium text-muted-foreground">Hello, I'm</h2>
              <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-foreground">
                {personal.name}
              </h1>
              <h3 className="text-2xl md:text-3xl font-semibold text-primary/90">
                {personal.title}
              </h3>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              {personal.tagline}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button size="lg" className="rounded-full px-8" asChild>
                <Link to="contact" smooth={true} duration={500} offset={-70}>
                  Contact Me
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 gap-2" asChild>
                <a href={personal.resumeUrl} download>
                  <Download className="h-4 w-4" /> Resume
                </a>
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              {personal.social.linkedin && (
                <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {personal.social.github && (
                <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              )}
              <a href={`mailto:${personal.email}`} className="p-2 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border-2 border-primary/20 p-2">
              <div className="w-full h-full rounded-full overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay" />
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
