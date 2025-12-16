import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import img1 from "@assets/generated_images/elegant_food_distribution_warehouse_hero_image.png";
import img2 from "@assets/generated_images/fresh_gourmet_cheese_wheel.png";
import img3 from "@assets/generated_images/high_quality_butter_block.png";
import img4 from "@assets/generated_images/fresh_golden_pineapples.png";
import img5 from "@assets/generated_images/dry_goods_in_burlap_sacks.png";

const galleryItems = [
  { id: 1, src: img1, alt: "Bodega Principal", span: "col-span-2 row-span-2" },
  { id: 2, src: img2, alt: "Quesos Frescos", span: "col-span-1 row-span-1" },
  { id: 3, src: img3, alt: "Mantequilla", span: "col-span-1 row-span-1" },
  { id: 4, src: img4, alt: "Frutas Seleccionadas", span: "col-span-1 row-span-2" },
  { id: 5, src: img5, alt: "Granos y Secos", span: "col-span-1 row-span-1" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Galería</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Nuestra Operación en Imágenes
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`relative group overflow-hidden rounded-lg cursor-pointer ${item.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedImage(item.src)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-primary"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
