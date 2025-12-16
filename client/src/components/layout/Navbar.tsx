import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Nosotros", href: "/#about" },
    { name: "Productos", href: "/#products" },
    { name: "Pagos", href: "/pagos" },
    { name: "Contacto", href: "/#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Check if we are on the home page
    const isHome = window.location.pathname === "/";
    
    if (href.startsWith("/#") && isHome) {
        e.preventDefault();
        const element = document.querySelector(href.substring(1));
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMobileMenuOpen(false);
        }
    } else if (href.startsWith("/#") && !isHome) {
        // Allow default behavior (navigation to home + hash)
        setIsMobileMenuOpen(false);
    } else {
        // Standard link navigation (e.g. /pagos)
         setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-black/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-bold text-primary tracking-wider">
          DISTRIBUIDORA
        </a>

        {/* Mobile Toggle */}
        <button
          className="text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl p-6 flex flex-col space-y-4 border-t border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e: any) => scrollToSection(e, link.href)}
              className="text-white hover:text-primary text-lg font-medium cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
          <Button 
            className="w-full bg-primary text-black"
            onClick={() => {
                const element = document.querySelector("#order");
                if(element) {
                     element.scrollIntoView({ behavior: "smooth" });
                     setIsMobileMenuOpen(false);
                } else {
                    window.location.href = "/#order";
                }
            }}
          >
            Hacer Pedido
          </Button>
        </div>
      )}
    </nav>
  );
}
