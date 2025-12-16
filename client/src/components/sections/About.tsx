import { motion } from "framer-motion";
import { CheckCircle, Truck, CreditCard, Users, Building, Weight } from "lucide-react";
import aboutImage from "@assets/generated_images/dry_goods_in_burlap_sacks.png";

export function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Sobre Nosotros</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Más de una década nutriendo a Colombia
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fundada en el corazón de Bogotá, nuestra empresa nació con la misión de conectar el campo con la ciudad. 
              Comenzamos como una pequeña bodega familiar y hoy somos referentes en la distribución de alimentos de primera necesidad, 
              garantizando frescura y calidad en cada entrega.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Nos especializamos en atender tanto a grandes distribuidores como a pequeños negocios, entendiendo que cada cliente 
              merece un trato personalizado y productos que cumplan con los más altos estándares.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: CheckCircle, text: "Calidad Certificada" },
                { icon: Truck, text: "Cumplimiento en Entregas" },
                { icon: CreditCard, text: "Flexibilidad de Pago" },
                { icon: Building, text: "Bodega Propia" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <item.icon className="text-primary h-5 w-5" />
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary font-serif">12+</p>
                <p className="text-xs text-muted-foreground uppercase mt-1">Años Exp.</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary font-serif">500+</p>
                <p className="text-xs text-muted-foreground uppercase mt-1">Clientes</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary font-serif">10k</p>
                <p className="text-xs text-muted-foreground uppercase mt-1">Toneladas</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[600px] w-full rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={aboutImage} 
                alt="Nuestra Bodega" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary rounded-lg -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
