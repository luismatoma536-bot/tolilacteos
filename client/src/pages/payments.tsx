import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Banknote, Smartphone, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Payments() {
  const paymentMethods = [
    {
      title: "Transferencia Bancaria",
      icon: <CreditCard className="h-10 w-10 text-primary mb-4" />,
      description: "Realiza tu pago directamente a nuestra cuenta de ahorros Bancolombia.",
      details: ["Banco: Bancolombia", "Tipo: Ahorros", "Número: 123-456789-00", "Titular: Distribuidora S.A.S"],
    },
    {
      title: "Nequi / Daviplata",
      icon: <Smartphone className="h-10 w-10 text-primary mb-4" />,
      description: "Pagos rápidos y fáciles desde tu celular.",
      details: ["Nequi: 300 123 4567", "Daviplata: 300 987 6543"],
    },
    {
      title: "Efectivo Contraentrega",
      icon: <Banknote className="h-10 w-10 text-primary mb-4" />,
      description: "Paga al recibir tu pedido en la puerta de tu negocio o casa.",
      details: ["Solo para Bogotá y Soacha", "Monto máximo: $2.000.000 COP"],
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Métodos de Pago
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Ofrecemos múltiples opciones para facilitar tus compras. Elige la que mejor se adapte a tu negocio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="text-center">
                    <div className="flex justify-center">{method.icon}</div>
                    <CardTitle className="text-2xl font-serif">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-6">{method.description}</p>
                    <ul className="text-left space-y-3 bg-muted/30 p-4 rounded-lg">
                      {method.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm font-medium">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 bg-primary/5 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-serif mb-4">Política de Pagos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Para clientes recurrentes con buen historial crediticio, ofrecemos plazos de pago de hasta 3 días después de la entrega. 
              Para nuevos clientes, los primeros 3 pedidos deben ser cancelados contraentrega o anticipadamente.
              Todos nuestros precios incluyen IVA.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
