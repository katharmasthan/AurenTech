import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export default function ScrollReveal({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 0.7,
  yOffset = 35
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // once: true ensures it only triggers once upon scrolling down for optimal premium user experience
  const isInView = useInView(ref, { once: true, margin: "-12% 0px -12% 0px" });

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: yOffset, filter: "blur(6px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" }
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }} // Elegant easeOutQuart transition
      className={className}
    >
      {children}
    </motion.div>
  );
}
