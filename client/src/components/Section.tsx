import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  background?: "default" | "muted";
}

export default function Section({ id, title, subtitle, children, className, background = "default" }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        "py-20 md:py-28",
        background === "muted" ? "bg-muted/30" : "bg-background",
        className
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16 max-w-2xl"
          >
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                  {title}
                </span>
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-muted-foreground">{subtitle}</p>
            )}
            <div className="h-1 w-20 bg-primary/30 mt-4 rounded-full" />
          </motion.div>
        )}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
