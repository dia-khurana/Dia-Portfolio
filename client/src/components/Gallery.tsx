import Section from "./Section";
import { portfolioData } from "@/data/portfolio";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Gallery() {
  const { gallery } = portfolioData;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Section id="gallery" title="Gallery" subtitle="Highlights from hackathons, conferences, and events">
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {gallery.map((src, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative group cursor-zoom-in overflow-hidden rounded-xl bg-muted"
              >
                <img 
                  src={src} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-auto object-cover transition-all duration-500 group-hover:brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </motion.div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl w-full p-0 overflow-hidden bg-transparent border-none shadow-none">
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </Section>
  );
}
