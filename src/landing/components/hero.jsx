import styles from "../landing.module.scss";
import bg from "../../assets/images/hero/bg.png";
import lights from "../../assets/images/hero/bgg.png";
import iconBg from "../../assets/images/hero/icons/icon-bg.png";
import icon1 from "../../assets/images/hero/icons/1.svg";
import icon2 from "../../assets/images/hero/icons/2.svg";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import Stars from "../../base/stars/stars";
const heroList = [
  {
    id: "1",
    icon: icon1,
    title: "Real-Time Scam Detection",
    text: "Instantly identify and flag scams as they happen, keeping you protected in real-time.",
  },
  {
    id: "2",
    icon: icon2,
    title: "Cross-Platform Monitoring",
    text: "Seamlessly monitor Twitter, Telegram, and more for scams across all your platforms.",
  },
  {
    id: "3",
    icon: icon2,
    title: "AI-Powered Sentiment Analysis",
    text: "Detect manipulative language and emotional triggers to uncover sophisticated scams.",
  },
  {
    id: "4",
    icon: icon2,
    title: "Customizable Alerts",
    text: "Instantly identify and flag scams as they happen, keeping you protected in real-time.",
  },
];
export default function Hero() {
  const controlsBefore = useAnimation();
  const controlsAfter = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await controlsBefore.start({ rotate: -120 });
      await controlsBefore.start({ rotate: -60 });
      await controlsBefore.start({ rotate: -90 });
    };

    sequence();
  }, [controlsBefore]);
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 10 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 10, delay },
    },
  });
  const fadeIn = (delay = 0) => ({
    initial: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 10, delay },
    },
  });
  return (
    <section className={styles["hero"]}>
      <div className={styles["hero__bg"]}>
        <Stars />
      </div>
      <div className={styles["hero__lights"]}>
        <img src={lights} alt="" />
        <motion.div
          className={styles.hero__shape}
          initial={{ rotate: -90, opacity: 0.5, scale: 0.9 }} // Initial state
          animate={{
            opacity: [0.7, 1, 0.7], // Fade in and out
            scaleX: [0.6, 1.1, 0.6], // Grow and shrink
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        ></motion.div>
      </div>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-title"]}>
            <motion.h6 {...fadeIn(0.2)} className="sup">
              AI Sentinel
            </motion.h6>
            <motion.h1 {...fadeIn(0.3)}>
              AI-Powered Scam Detection for a Safer Web
            </motion.h1>
            <motion.p {...fadeIn(0.4)}>
              Protect yourself from scams on Twitter, Telegram, and more with
              our cutting-edge AI agent.
            </motion.p>
            <motion.a {...fadeIn(0.5)} href="#" className="button primary">
              Try It Now
            </motion.a>
          </div>
          <div className={styles["hero__inner-row"]}>
            {heroList.map((item, index) => {
              return (
                <motion.div
                  {...fadeInUp(index / 5)}
                  className={styles["heroItem"]}
                  {...item}
                  key={index}
                >
                  <div className={styles["heroItem__inner"]}>
                    <div className={styles["heroItem__icon"]}>
                      <img src={iconBg} alt="" />
                      <span>
                        <img src={item.icon} alt="" />
                      </span>
                    </div>
                    <div className={styles["heroItem__content"]}>
                      <h6>{item.title}</h6>
                      <p className="ex">{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
