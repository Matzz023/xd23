import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "@/components/loading-screen";
import PricingCard from "@/components/pricing-card";
import FeatureCard from "@/components/feature-card";
import SocialLink from "@/components/social-link";
import FloatingElements from "@/components/floating-elements";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-black text-white font-inter relative">
      <LoadingScreen isVisible={isLoading} />
      <FloatingElements />
      
      {/* Global Animated Background */}
      <div className="fixed inset-0 opacity-30 pointer-events-none overflow-hidden z-0">
        {Array.from({ length: 30 }).map((_, index) => (
          <motion.div
            key={`global-particle-${index}`}
            className="absolute bg-white rounded-full"
            style={{
              width: `${2 + Math.random() * 6}px`,
              height: `${2 + Math.random() * 6}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 30, -30, 0],
              y: [0, -40, 40, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.2,
            }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, index) => (
          <motion.div
            key={`global-blob-${index}`}
            className="absolute bg-gradient-to-r from-white to-gray-400 rounded-full blur-2xl"
            style={{
              width: `${80 + Math.random() * 120}px`,
              height: `${80 + Math.random() * 120}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 60, -60, 0],
              y: [0, -50, 50, 0],
              scale: [1, 1.3, 0.7, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 1,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.header
        className="glass-dark fixed w-full top-0 z-40 relative"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-black">
              <span className="animated-gradient bg-clip-text text-transparent">
                CashBloxy
              </span>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative pt-8 z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center px-4 -mt-16"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-8 leading-tight"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Compra <span className="animated-gradient bg-clip-text text-transparent">Robux</span>
            <br />
            <span className="text-white">Seguro y Rápido</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Los mejores precios en Robux con entrega instantánea. Seguro, confiable y al mejor precio del mercado.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <motion.button
              className="glass-morphism hover-grow px-8 py-4 rounded-2xl font-semibold text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('precios')}
            >
              Ver Precios
            </motion.button>
            <motion.button
              className="bg-white text-black hover-grow px-8 py-4 rounded-2xl font-semibold text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contacto')}
            >
              Comprar Ahora
            </motion.button>
          </motion.div>
        </motion.div>


      </section>

      {/* Pricing Section */}
      <section id="precios" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Nuestros <span className="animated-gradient bg-clip-text text-transparent">Precios</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ofertas exclusivas con los mejores precios del mercado. Entrega inmediata garantizada.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <PricingCard 
              amount="400 Robux" 
              price="$2.99" 
              delay={0.2}
              imageUrl="https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/original/4X/e/d/f/edfae9388da4cd8496b885a8a2df613372500d9c.png"
              buyLink="#contacto"
            />
            <PricingCard 
              amount="800 Robux" 
              price="$4.99" 
              delay={0.4}
              imageUrl="https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/original/4X/e/d/f/edfae9388da4cd8496b885a8a2df613372500d9c.png"
              buyLink="#contacto"
            />
            <PricingCard 
              amount="1,700 Robux" 
              price="$9.99" 
              isPopular={true} 
              delay={0.6}
              imageUrl="https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/original/4X/e/d/f/edfae9388da4cd8496b885a8a2df613372500d9c.png"
              buyLink="#contacto"
            />
            <PricingCard 
              amount="4,500 Robux" 
              price="$24.99" 
              delay={0.8}
              imageUrl="https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/original/4X/e/d/f/edfae9388da4cd8496b885a8a2df613372500d9c.png"
              buyLink="#contacto"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              ¿Por qué <span className="animated-gradient bg-clip-text text-transparent">CashBloxy</span>?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon="⚡"
              title="Entrega Segura"
              description="Recibe tus Robux en tu cuenta personal"
              delay={0}
            />
            <FeatureCard
              icon="🔒"
              title="100% Confiable"
              description="Transacciones protegidas con los más altos estándares de seguridad."
              delay={0.2}
            />
            <FeatureCard
              icon="💰"
              title="Mejor Precio"
              description="Los precios más competitivos del mercado con ofertas exclusivas."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8">
              Síguenos en <span className="animated-gradient bg-clip-text text-transparent">Redes</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Mantente al día con nuestras ofertas y promociones especiales
            </p>

            <div className="flex justify-center space-x-8 mb-16">
              <SocialLink
                href="https://tiktok.com"
                icon="fab fa-tiktok"
                platform="tiktok"
                hoverColor="text-pink-400"
              />
              <SocialLink
                href="https://discord.com"
                icon="fab fa-discord"
                platform="discord"
                hoverColor="text-indigo-400"
              />
              <SocialLink
                href="https://telegram.org"
                icon="fab fa-telegram"
                platform="telegram"
                hoverColor="text-blue-400"
              />
              <SocialLink
                href="https://instagram.com"
                icon="fab fa-instagram"
                platform="instagram"
                hoverColor="text-purple-400"
              />
            </div>

            <motion.div
              className="glass-morphism rounded-3xl p-8 max-w-2xl mx-auto"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold mb-4">¿Necesitas Ayuda?</h3>
              <p className="text-gray-400 mb-6">Contáctanos en cualquier momento para resolver tus dudas</p>
              <motion.button
                className="bg-white text-black hover-grow px-8 py-4 rounded-xl font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://discord.gg/cashbloxy', '_blank')}
              >
                Contactar Soporte
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-dark py-6 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Left side - Company info */}
            <div className="text-left">
              <div className="text-2xl font-black mb-2">
                <span className="animated-gradient bg-clip-text text-transparent">CashBloxy</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">La forma más segura y rápida de comprar Robux</p>
              <div className="mt-2 text-xs text-gray-600">
                © 2024 CashBloxy. Todos los derechos reservados.
              </div>
            </div>
            
            {/* Right side - Social media */}
            <div className="flex flex-col items-end">
              <p className="text-sm text-gray-400 mb-3">Síguenos</p>
              <div className="flex space-x-4">
                <SocialLink
                  href="https://tiktok.com"
                  icon="fab fa-tiktok"
                  platform="tiktok"
                  hoverColor="text-pink-400"
                />
                <SocialLink
                  href="https://discord.com"
                  icon="fab fa-discord"
                  platform="discord"
                  hoverColor="text-indigo-400"
                />
                <SocialLink
                  href="https://telegram.org"
                  icon="fab fa-telegram"
                  platform="telegram"
                  hoverColor="text-blue-400"
                />
                <SocialLink
                  href="https://instagram.com"
                  icon="fab fa-instagram"
                  platform="instagram"
                  hoverColor="text-purple-400"
                />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
