import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Location() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Ubicación y Contacto</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
              Visítanos en nuestra Bodega Principal
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Dirección</h4>
                  <p className="text-muted-foreground">Calle 123 # 45 - 67, Zona Industrial</p>
                  <p className="text-muted-foreground">Bogotá D.C., Colombia</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Teléfonos</h4>
                  <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">+57 (601) 123 4567</p>
                  <p className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">+57 300 987 6543</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Correo Electrónico</h4>
                  <p className="text-muted-foreground">ventas@distribuidora.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Horario de Atención</h4>
                  <p className="text-muted-foreground">Lunes a Sábado: 4:00 AM - 4:00 PM</p>
                  <p className="text-muted-foreground">Domingos: 6:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <Button 
                className="bg-[#25D366] hover:bg-[#128C7E] text-white"
                onClick={() => window.open("https://wa.me/573000000000", "_blank")}
              >
                WhatsApp Directo
              </Button>
              <Button 
                variant="outline" 
                className="border-foreground/20"
                onClick={() => window.location.href = "tel:+573009876543"}
              >
                Llamar Ahora
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-[400px] bg-muted rounded-xl overflow-hidden shadow-lg relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.3928066265!2d-74.24789376690443!3d4.648625927871617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bfd2da6cb29%3A0x239d635520a33914!2zQm9nb3TDoQ!5e0!3m2!1ses!2sco!4v1710000000000!5m2!1ses!2sco" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
