import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

// Images
import cheeseImg from "@assets/generated_images/fresh_gourmet_cheese_wheel.png";
import butterImg from "@assets/generated_images/high_quality_butter_block.png";
import pineappleImg from "@assets/generated_images/fresh_golden_pineapples.png";
import dryImg from "@assets/generated_images/dry_goods_in_burlap_sacks.png";

type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  unit: string;
  image: string;
  available: boolean;
  category: "quesos" | "mantequilla" | "pinas" | "secos";
};

const products: Product[] = [
  {
    id: "q1",
    name: "Queso Costeño",
    description: "Queso fresco salado, ideal para acompañamientos.",
    price: "$22,000",
    unit: "Kilo",
    image: cheeseImg,
    available: true,
    category: "quesos",
  },
  {
    id: "q2",
    name: "Queso Mozzarella",
    description: "Bloque ideal para pizzerías y restaurantes.",
    price: "$28,000",
    unit: "Kilo",
    image: cheeseImg,
    available: true,
    category: "quesos",
  },
  {
    id: "m1",
    name: "Mantequilla Industrial",
    description: "Mantequilla sin sal para repostería.",
    price: "$18,000",
    unit: "Kilo",
    image: butterImg,
    available: true,
    category: "mantequilla",
  },
  {
    id: "p1",
    name: "Piña Oro Miel",
    description: "Dulce y jugosa, seleccionada a mano.",
    price: "$4,500",
    unit: "Unidad",
    image: pineappleImg,
    available: true,
    category: "pinas",
  },
  {
    id: "s1",
    name: "Arroz Premium",
    description: "Grano entero, bulto por 50kg.",
    price: "$180,000",
    unit: "Bulto",
    image: dryImg,
    available: true,
    category: "secos",
  },
   {
    id: "s2",
    name: "Frijol Bola Roja",
    description: "Seleccionado, carga seca de primera.",
    price: "$12,000",
    unit: "Kilo",
    image: dryImg,
    available: true,
    category: "secos",
  },
];

export function Products() {
  const [activeTab, setActiveTab] = useState("quesos");

  const categories = [
    { id: "quesos", label: "Quesos" },
    { id: "mantequilla", label: "Mantequilla" },
    { id: "pinas", label: "Piñas" },
    { id: "secos", label: "Carga Seca" },
  ];

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Nuestro Catálogo</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Productos Frescos y de Calidad
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Seleccionamos lo mejor del campo para tu negocio. Venta por mayor y al detal con garantía de frescura.
          </p>
        </div>

        <Tabs defaultValue="quesos" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-center mb-8 overflow-x-auto pb-2">
            <TabsList className="bg-transparent p-0 h-auto flex flex-wrap gap-4 justify-center">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="px-6 py-3 text-base font-medium rounded-full border border-primary/20 bg-white shadow-sm 
                             data-[state=active]:bg-primary data-[state=active]:text-black data-[state=active]:scale-105 data-[state=active]:shadow-md
                             hover:bg-primary/10 hover:border-primary transition-all duration-300 cursor-pointer"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products
                  .filter((p) => p.category === cat.id)
                  .map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-none bg-card">
                        <div className="relative h-48 overflow-hidden rounded-t-lg">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <Badge className="absolute top-3 right-3 bg-primary text-black">
                            {product.unit}
                          </Badge>
                        </div>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-xl font-serif">{product.name}</CardTitle>
                            <span className="text-lg font-bold text-primary">{product.price}</span>
                          </div>
                          <CardDescription>{product.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className={`w-2 h-2 rounded-full ${product.available ? 'bg-green-500' : 'bg-red-500'}`} />
                            {product.available ? "Disponible en stock" : "Agotado"}
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button 
                            className="w-full group"
                            onClick={() => {
                              document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
                            }}
                          >
                            <ShoppingCart className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                            Agregar al Pedido
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-black">
            <Download className="mr-2 h-5 w-5" />
            Descargar Catálogo Completo (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
