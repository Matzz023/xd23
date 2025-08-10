import { motion } from "framer-motion";

interface SocialLinkProps {
  href: string;
  icon: string;
  platform: string;
  hoverColor: string;
}

export default function SocialLink({ href, icon, platform, hoverColor }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-morphism hover-grow p-4 rounded-2xl transition-all duration-300 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <i className={`${icon} text-3xl transition-colors duration-300 group-hover:${hoverColor}`}></i>
    </motion.a>
  );
}
