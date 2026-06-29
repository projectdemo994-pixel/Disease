import type { Transition, Variants } from "framer-motion";

export const smoothEase = [0.22, 1, 0.36, 1] as const;

export const fadeUp = (delay = 0, reduced = false): {
  initial: object;
  whileInView: object;
  viewport: object;
  transition: Transition;
} => ({
  initial: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: smoothEase },
});

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: smoothEase } },
};
