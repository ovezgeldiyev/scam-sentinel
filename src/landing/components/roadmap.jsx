import classNames from "classnames";
import styles from "../landing.module.scss";
import shape from "@/assets/images/roadmap/shape.svg";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const roadmapList = [
  {
    id: "1",
    step: "Step 1:",
    status: "true",
    title: "Launch AI Sentinel",
    text: "Introducing our AI-powered scam detection for Twitter and Telegram, with real-time alerts and sentiment analysis to keep you safe.",
  },
  {
    id: "2",
    step: "Step 2:",
    current: "true",
    title: "Expand Platform Support",
    text: "Adding support for Instagram, Discord, and more, so you can stay protected across all your favorite platforms.",
  },
  {
    id: "3",
    step: "Step 3:",
    title: "Enhance AI Capabilities",
    text: "Upgrading our AI with deep learning to detect emerging scam tactics and provide even more accurate, real-time protection.",
  },
  {
    id: "4",
    step: "Step 4:",
    title: "Global Community Integration",
    text: "Launching a global community platform where users can report scams, share insights, and collaborate to make the internet safer for everyone.",
  },
];
export default function Roadmap() {
  let section = useRef(null);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const w1 = useTransform(scrollYProgress, [0, 1], [20, 600]);
  const fadeInUp = (delay = 0) => ({
    initial: { opacity: 0, y: 10 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 10, delay },
    },
  });
  return (
    <section ref={section} className={styles["roadmap"]}>
      <motion.div style={{ width: w1 }} className={styles["roadmap__shape"]}>
        <img src={shape} alt="" />
      </motion.div>
      <div className="auto__container">
        <div className={styles["roadmap__inner"]}>
          <div className={styles["roadmap__inner-title"]}>
            <motion.h2 {...fadeInUp(0.2)}>
              Our Journey Toward Innovation
            </motion.h2>
            <motion.p {...fadeInUp(0.4)}>
              We’re on a mission to make the internet safer. Here’s how we’re
              building the future of scam detection
            </motion.p>
          </div>
          <div className={styles["roadmap__inner-col"]}>
            {roadmapList.map((item, index) => {
              return (
                <motion.div
                  {...fadeInUp(index / 5)}
                  className={classNames(styles["roadmapItem"], {
                    [styles.active]: item?.status,
                    [styles.current]: item?.current,
                  })}
                  {...item}
                  key={index}
                >
                  <span></span>
                  <div className={styles["roadmapItem__wrapper"]}>
                    <div className={styles["roadmapItem__inner"]}>
                      <h5 className="big">{item.step}</h5>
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
