import type { Variants, Transition } from 'framer-motion'

// Default spring transition
export const springTransition: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
}

// Smooth ease transition
export const easeTransition: Transition = {
  type: 'tween',
  ease: [0.25, 0.1, 0.25, 1],
  duration: 0.3,
}

// Fade in/out variants
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

// Scale variants (for buttons, cards)
export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: easeTransition,
  },
}

// Slide up variants (for modals, drawers)
export const slideUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: easeTransition,
  },
}

// Slide in from right (for panels)
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: easeTransition,
  },
}

// Stagger children animation
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

// Child item for stagger
export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
}

// Button press animation
export const buttonTapScale = {
  scale: 0.98,
}

// Hover scale animation
export const hoverScale = {
  scale: 1.02,
}
