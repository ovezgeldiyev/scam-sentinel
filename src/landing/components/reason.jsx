import styles from "../landing.module.scss";
import bg from "../../assets/images/reason/bg.png";
import icon1 from "../../assets/images/reason/1.svg";
import icon2 from "../../assets/images/reason/2.svg";
import icon3 from "../../assets/images/reason/3.svg";
import icon4 from "../../assets/images/reason/4.svg";
import { motion } from "framer-motion";
import Stars from "../../base/stars/stars";

const reasonList = [
  {
    id: "1",
    icon: icon1,
    title: "Cutting-Edge AI Technology",
    text: "Our advanced AI uses machine learning and sentiment analysis to detect even the most sophisticated scams with unmatched accuracy.",
  },
  {
    id: "2",
    icon: icon2,
    title: (
      <>
        Real-Time <br /> Protection
      </>
    ),
    text: "Stay safe 24/7 with real-time monitoring and instant alerts, so you never fall victim to scams on Twitter, Telegram, or other platforms.",
  },
  {
    id: "3",
    icon: icon3,
    title: (
      <>
        User-Friendly & <br />
        Secure
      </>
    ),
    text: "Enjoy a seamless experience with an intuitive dashboard, customizable alerts, and end-to-end encryption to protect your privacy",
  },
  {
    id: "4",
    icon: icon4,
    title: "Community-Powered Defense",
    text: "Join a global community fighting scams. Report suspicious activity and help improve detection for everyone, everywhere.",
  },
];
export default function Reason() {
  const fadeInLeft = (delay = 0) => ({
    initial: { opacity: 0, x: -10 },
    whileInView: {
      opacity: 1,
      x: 0,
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
    <section className={styles["reason"]}>
      <Stars />
      <div className="auto__container">
        <div className={styles["reason__inner"]}>
          <div className={styles["reason__inner-title"]}>
            <motion.h2 {...fadeInLeft(0.2)}>
              Why Choose AI <br />
              Scam Sentinel?
            </motion.h2>
            <motion.p {...fadeInLeft(0.3)}>
              In a world full of online threats, our AI Sentinel is your
              ultimate shield against scams. Here’s why we stand out:
            </motion.p>
            <motion.a {...fadeInLeft(0.4)} href="#" className="button primary">
              Get Started
            </motion.a>
          </div>
          <div className={styles["reason__inner-row"]}>
            {reasonList.map((item, index) => {
              return (
                <motion.div
                  {...fadeIn(index / 5)}
                  className={styles["reasonItem"]}
                  {...item}
                  key={index}
                >
                  <div className={styles["reasonItem__inner"]}>
                    <div className={styles["reasonItem__icon"]}>
                      <img src={item.icon} alt="" />
                    </div>
                    <h5>{item.title}</h5>
                    <p className="ex">{item.text}</p>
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
