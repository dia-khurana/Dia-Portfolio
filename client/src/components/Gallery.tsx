import Section from "./Section";
import { portfolioData } from "@/data/portfolio";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";

export default function Gallery() {
  const { gallery } = portfolioData;

  return (
    <Section id="gallery" title="Gallery" subtitle="Highlights from hackathons, conferences, and technical presentations">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {gallery.map((item, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="relative group cursor-zoom-in overflow-hidden rounded-xl bg-muted shadow-md hover:shadow-xl transition-all"
              >
                <img 
                  src={item.src} 
                  alt={item.caption} 
                  className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl w-[95vw] p-0 overflow-hidden bg-black/90 border-none shadow-2xl">
              <div className="relative group/modal">
                <img 
                  src={item.src} 
                  alt={item.caption} 
                  className="w-full h-auto max-h-[85vh] object-contain mx-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-white text-xl font-bold font-display">{item.caption}</h4>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </Section>
  );
}
