export const fadeUp = (y = 12, delay = 0) => ({
  initial: {
    opacity: 0,
    y: y,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.2,
  },

  transition: {
    duration: 0.8,
    delay: delay,
    ease: "easeOut" as const,
  },
});

export const imageReveal = {
  initial: {
    opacity: 0,
    scale: 1.02,
  },

  whileInView: {
    opacity: 1,
    scale: 1,
  },

  viewport: {
    once: true,
    amount: 0.2,
  },

  transition: {
    duration: 1.2,
    ease: "easeOut" as const,
  },
};