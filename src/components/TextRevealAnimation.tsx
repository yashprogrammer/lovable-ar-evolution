import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TextRevealAnimationProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const TextRevealAnimation = ({ 
  children, 
  delay = 0,
  className = ""
}: TextRevealAnimationProps) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0,
        y: 20,
      }}
      whileInView={{ 
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      viewport={{ once: false, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

