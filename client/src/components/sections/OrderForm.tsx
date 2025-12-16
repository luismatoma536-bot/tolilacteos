import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "El nombre es muy corto"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Número de teléfono inválido"),
  companyType: z.string().min(1, "Selecciona un tipo de negocio"),
  products: z.string().min(10, "Describe tu pedido con más detalle"),
});

export function OrderForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      companyType: "",
      products: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "¡Pedido Recibido!",
      description: "Nos pondremos en contacto contigo en breve para confirmar detalles y pago.",
      action: <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white"><CheckCircle className="h-5 w-5" /></div>
    });
    form.reset();
  }

  return (
    <section id="order" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Haz tu Pedido</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Solicita tu cotización o pedido en línea
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Completa el formulario y nuestro equipo comercial te contactará para confirmar disponibilidad y coordinar el pago.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="bg-primary/20 p-2 rounded-full text-primary">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Confirmación Rápida</h4>
                  <p className="text-sm text-muted-foreground">Te contactamos en menos de 2 horas hábiles.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="bg-primary/20 p-2 rounded-full text-primary">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Pago Flexible</h4>
                  <p className="text-sm text-muted-foreground">Aceptamos Nequi, Bancolombia y damos hasta 3 días de plazo.</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="shadow-xl border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle>Formulario de Pedido</CardTitle>
              <CardDescription>Ingresa tus datos y los productos que necesitas.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nombre Completo / Razón Social</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej. Juan Pérez / Tienda La Esquina" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono / WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="Ej. 300 123 4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Correo Electrónico</FormLabel>
                          <FormControl>
                            <Input placeholder="correo@ejemplo.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="companyType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Cliente</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona una opción" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="hogar">Consumidor Final (Hogar)</SelectItem>
                            <SelectItem value="restaurante">Restaurante / Hotel</SelectItem>
                            <SelectItem value="tienda">Tienda / Minimercado</SelectItem>
                            <SelectItem value="distribuidor">Distribuidor Mayorista</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="products"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Detalle del Pedido</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Ej: 10 Kilos de Queso Mozzarella, 5 Bultos de Arroz..." 
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-primary text-black hover:bg-primary/90 text-lg">
                    <Send className="mr-2 h-5 w-5" /> Enviar Pedido
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
