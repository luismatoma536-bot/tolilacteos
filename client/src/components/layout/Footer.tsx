import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-4 tracking-wider">
              DISTRIBUIDORA
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Llevamos los mejores productos del campo a tu negocio. Calidad, cumplimiento y confianza en cada entrega.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-primary hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-primary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-primary hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#hero" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Catálogo de Productos</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">Nuestra Historia</a></li>
              <li><a href="#order" className="hover:text-primary transition-colors">Realizar Pedido</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Newsletter / Payments */}
          <div>
            <h4 className="text-lg font-bold mb-6">Suscríbete</h4>
            <p className="text-gray-400 text-sm mb-4">
              Recibe ofertas y actualizaciones de precios semanales.
            </p>
            <div className="flex gap-2 mb-8">
              <input 
                type="email" 
                placeholder="Tu correo" 
                className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-primary"
              />
              <button className="bg-primary text-black px-4 py-2 rounded text-sm font-bold hover:bg-white transition-colors">
                OK
              </button>
            </div>
            
            <h5 className="text-sm font-bold mb-3 text-gray-500 uppercase">Métodos de Pago</h5>
            <div className="flex gap-3 text-xs text-gray-400">
              <span className="border border-white/20 px-2 py-1 rounded">Bancolombia</span>
              <span className="border border-white/20 px-2 py-1 rounded">Nequi</span>
              <span className="border border-white/20 px-2 py-1 rounded">Efectivo</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-xs">
          <p>© 2024 Distribuidora de Alimentos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
