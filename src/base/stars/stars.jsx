import React from "react";
import { motion } from "framer-motion";
import styles from "./stars.module.scss";

const Stars = () => {
  // Generate an array of stars with random positions and sizes
  const stars = Array.from({ length: 100 }).map((_, index) => ({
    id: index,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    color: Math.random() > 0.5 ? "#00FFF0" : "#329DCA", // Randomly assign color
    size: `${Math.random() * 3 + 1}px`, // Random size between 1px and 4px
    delay: Math.random() * 2, // Random delay for twinkling animation
  }));

  return (
    <div className={styles.container}>
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className={styles.star}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }} // Twinkling effect
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default Stars;
