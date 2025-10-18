import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { useTransition } from "@/contexts/TransitionContext";

interface SectionAnimationWrapperProps {
  children: ReactNode;
}

export const SectionAnimationWrapper = ({ children }: SectionAnimationWrapperProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });
  const { isTransitioning } = useTransition();

  // When transitioning, fade out content immediately
  // When not transitioning and in view, fade in content after model animation completes
  const shouldShow = isInView && !isTransitioning;

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0,
        scale: 0.95,
      }}
      animate={shouldShow ? { 
        opacity: 1,
        scale: 1,
      } : {
        opacity: 0,
        scale: 0.95,
      }}
      transition={{
        duration: shouldShow ? 0.6 : 0.3, // Faster fade out, slower fade in
        delay: shouldShow ? 0 : 0, // Wait for model animation to complete before showing
        ease: shouldShow ? [0.645, 0.045, 0.355, 1] : [0.43, 0.13, 0.23, 0.96], // Different easing for fade out
      }}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      {children}
    </motion.div>
  );
};

