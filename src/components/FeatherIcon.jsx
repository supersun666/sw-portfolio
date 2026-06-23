import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { cn } from "../lib/utils";

export default function FeatherIcon({ className }) {
  const [isHovered, setIsHovered] = useState(false);

  const pathLength = useMotionValue(0);
  const opacity = useTransform(pathLength, [0, 0.5, 1], [0, 1, 1]);

  useEffect(() => {
    if (isHovered) {
      pathLength.set(0);
      const controls = motion.animate(pathLength, 1, {
        duration: 0.8,
        ease: "easeInOut",
      });
      return () => controls.stop();
    }
  }, [isHovered, pathLength]);

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: 20, height: 20 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ position: "absolute", opacity: isHovered ? 0 : 1, transition: "opacity 0.3s ease" }}
      >
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
        <line x1="16" y1="8" x2="2" y2="22" />
        <line x1="17.5" y1="15" x2="9" y2="15" />
      </svg>
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ position: "absolute", opacity: isHovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        <motion.path
          d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"
          style={{ pathLength, opacity }}
        />
        <motion.line x1="16" y1="8" x2="2" y2="22" style={{ pathLength, opacity }} />
        <motion.line x1="17.5" y1="15" x2="9" y2="15" style={{ pathLength, opacity }} />
      </motion.svg>
    </div>
  );
}
