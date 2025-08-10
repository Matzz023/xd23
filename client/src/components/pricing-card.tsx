import { motion } from "framer-motion";

interface PricingCardProps {
  amount: string;
  price: string;
  isPopular?: boolean;
  delay?: number;
  imageUrl?: string;
  buyLink?: string;
}

export default function PricingCard({ amount, price, isPopular = false, delay = 0, imageUrl, buyLink }: PricingCardProps) {
  return (
    <motion.div
      className="glass-morphism hover-grow rounded-3xl p-8 text-center relative"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-white text-black px-4 py-1 rounded-full text-sm font-bold">
            MÁS POPULAR
          </span>
        </div>
      )}
      
      {imageUrl ? (
        <img 
          src={imageUrl} 
          alt="Robux"
          className="w-16 h-16 mx-auto mb-6 object-contain"
        />
      ) : (
        <div className="robux-icon w-16 h-16 mx-auto mb-6 scale-150"></div>
      )}
      <h3 className="text-2xl font-bold mb-2">{amount}</h3>
      <div className="text-3xl font-black mb-6 animated-gradient bg-clip-text text-transparent">
        {price}
      </div>
      
      <motion.button
        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
          isPopular 
            ? 'bg-white text-black hover-grow' 
            : 'glass-dark hover-grow'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          if (buyLink?.startsWith('#')) {
            const element = document.getElementById(buyLink.slice(1));
            element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.open(buyLink || 'https://discord.gg/cashbloxy', '_blank');
          }
        }}
      >
        Contactanos
      </motion.button>
    </motion.div>
  );
}
