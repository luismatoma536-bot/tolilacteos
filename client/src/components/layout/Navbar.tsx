import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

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

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Nosotros", href: "/#about" },
    { name: "Productos", href: "/#products" },
    { name: "Pagos", href: "/pagos" },
    { name: "Contacto", href: "/#contact" },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isHome = window.location.pathname === "/";
    
    if (href.startsWith("/#") && isHome) {
        e.preventDefault();
        const element = document.querySelector(href.substring(1));
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMobileMenuOpen(false);
        }
    } else if (href.startsWith("/#") && !isHome) {
        setIsMobileMenuOpen(false);
    } else {
         setIsMobileMenuOpen(false);
    }
  };

  const menuVars = {
    initial: {
      scaleY: 0,
    },
    animate: {
      scaleY: 1,
      transition: {
        duration: 0.5,
        ease: "circOut",
      },
    },
    exit: {
      scaleY: 0,
      transition: {
        delay: 0.5,
        duration: 0.5,
        ease: "circIn",
      },
    },
  };

  const containerVars = {
    initial: {
      transition: {
        staggerChildren: 0.09,
        staggerDirection: -1,
      },
    },
    open: {
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.09,
        staggerDirection: 1,
      },
    },
  };

  const mobileLinkVars = {
    initial: {
      y: "30vh",
      transition: {
        duration: 0.5,
        ease: "circOut",
      },
    },
    open: {
      y: 0,
      transition: {
        ease: "circOut",
        duration: 0.7,
      },
    },
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || isMobileMenuOpen ? "bg-black/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-bold text-primary tracking-wider z-50 relative">
          DISTRIBUIDORA
        </a>

        {/* Animated Hamburger Button */}
        <button
          className="relative z-50 w-10 h-10 focus:outline-none text-white hover:text-primary transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="block w-8 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span
              className={cn(
                "block absolute h-0.5 w-8 bg-current transform transition duration-500 ease-in-out",
                isMobileMenuOpen ? "rotate-45 delay-200" : "-translate-y-2"
              )}
            ></span>
            <span
              className={cn(
                "block absolute h-0.5 w-8 bg-current transform transition duration-500 ease-in-out",
                isMobileMenuOpen ? "opacity-0" : ""
              )}
            ></span>
            <span
              className={cn(
                "block absolute h-0.5 w-8 bg-current transform transition duration-500 ease-in-out",
                isMobileMenuOpen ? "-rotate-45 delay-200" : "translate-y-2"
              )}
            ></span>
          </div>
        </button>
      </div>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-black/95 z-40 origin-top flex flex-col justify-center items-center"
          >
            <motion.div
              variants={containerVars}
              initial="initial"
              animate="open"
              exit="initial"
              className="flex flex-col items-center gap-6"
            >
              {navLinks.map((link) => (
                <div key={link.name} className="overflow-hidden">
                  <motion.div variants={mobileLinkVars}>
                    <Link
                      href={link.href}
                      onClick={(e: any) => scrollToSection(e, link.href)}
                      className="text-4xl md:text-5xl font-serif font-bold text-white hover:text-primary transition-colors cursor-pointer"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                </div>
              ))}
              
              <div className="overflow-hidden mt-8">
                <motion.div variants={mobileLinkVars}>
                   <Button 
                    size="lg"
                    className="bg-primary text-black hover:bg-white hover:text-primary text-xl px-8 py-6 rounded-full"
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
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
