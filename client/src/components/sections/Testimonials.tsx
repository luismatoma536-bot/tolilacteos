import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María Rodríguez",
    role: "Dueña de Restaurante",
    text: "Desde que compramos el queso y la mantequilla con ellos, la calidad de nuestros platos ha mejorado notablemente. ¡Y la entrega es siempre puntual!",
    rating: 5,
  },
  {
    name: "Carlos Méndez",
    role: "Distribuidor Local",
    text: "Excelente socio comercial. Los precios por bulto son muy competitivos y la facilidad de pago nos ayuda mucho con el flujo de caja.",
    rating: 5,
  },
  {
    name: "Ana Lucía Torres",
    role: "Cliente Hogar",
    text: "Me encanta pedir las piñas y el arroz para mi casa. Todo llega fresco y bien empacado. Súper recomendados.",
    rating: 4,
  },
  {
    name: "Julián Castro",
    role: "Panadería El Horno",
    text: "La mantequilla industrial es de primera. Mis panes quedan con un sabor increíble. Llevamos 2 años trabajando juntos.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Testimonios</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Lo que dicen nuestros clientes
          </h3>
        </div>

        <Carousel
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((t, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-4">
                <Card className="h-full border-none shadow-md bg-white">
                  <CardContent className="flex flex-col h-full p-6">
                    <Quote className="text-primary/30 h-10 w-10 mb-4" />
                    <p className="text-muted-foreground mb-6 flex-grow italic">"{t.text}"</p>
                    
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < t.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-foreground">{t.name}</h4>
                      <p className="text-xs text-muted-foreground uppercase">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
