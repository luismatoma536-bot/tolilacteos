import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import heroImage from "@assets/generated_images/elegant_food_distribution_warehouse_hero_image.png";

export function Hero() {
  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 leading-tight">
            Distribución de Alimentos con <span className="text-primary">Calidad y Confianza</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light">
            Quesos, mantequilla, piñas y carga seca al por mayor y al detal.
            Abastecemos tu negocio con los mejores productos de la región.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary text-black hover:bg-white hover:text-black min-w-[180px] text-lg h-12"
              onClick={scrollToOrder}
            >
              Hacer Pedido
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-black min-w-[180px] text-lg h-12 bg-transparent"
              onClick={() => window.open("https://wa.me/573000000000", "_blank")}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Cotizar por WhatsApp
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="h-10 w-10 opacity-70" />
      </motion.div>
    </section>
  );
}
