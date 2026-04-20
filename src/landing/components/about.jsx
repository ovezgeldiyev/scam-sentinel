import styles from "../landing.module.scss";
import shape from "../../assets/images/about/shape.svg";
import image1 from "../../assets/images/about/placeholder.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const aboutList = [
  {
    id: "1",
    image: image1,
    title: "Connect Your Accounts",
    text: "Link your Twitter, Telegram, and other platforms to our AI Sentinel in just a few clicks. It’s fast, secure, and hassle-free.",
  },
  {
    id: "2",
    image: image1,
    title: "AI Scans for Scams",
    text: "Our AI analyzes posts, messages, and links in real-time, using advanced algorithms to detect and flag potential scams instantly.",
  },
];
export default function About() {
  let section = useRef(null);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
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
  const w1 = useTransform(scrollYProgress, [0, 1], [200, 1024]);
  return (
    <section ref={section} className={styles["about"]}>
      <motion.div style={{ width: w1 }} className={styles["about__shape"]}>
        <img src={shape} alt="" />
      </motion.div>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-title"]}>
            <motion.h2 {...fadeInUp(0.2)}>How it works</motion.h2>
          </div>

          <div className={styles["about__inner-col"]}>
            {aboutList.map((item, index) => {
              return (
                <div className={styles["aboutItem"]} {...item} key={index}>
                  <div className={styles["aboutItem__content"]}>
                    <motion.h3 {...fadeIn(0.2)}>{item.title}</motion.h3>
                    <motion.p {...fadeIn(0.4)}>{item.text}</motion.p>
                  </div>
                  <motion.div {...fadeIn(0.4)} className={styles["aboutItem__image"]}>
                    <div className={styles["aboutItem__image-inner"]}>
                      <img src={item.image} alt="" />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
