"use client";
import { motion } from "framer-motion";

export const MotionCard = motion.div;
export const fadeIn = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.18, ease: "easeOut" },
};

export const hoverLift = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.995 },
  transition: { duration: 0.12 },
};
