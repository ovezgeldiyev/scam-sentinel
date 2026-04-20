import styles from "../landing.module.scss";
import { motion } from "framer-motion";

const pricingList = [
  {
    id: "1",
    plan: "Basic Plan",
    price: "Free",
    link: "#",
    button: "Free Trial",
    list: [
      {
        id: "1",
        text: "Real-time scam detection for 1 social media account.",
      },
      {
        id: "2",
        text: "Basic sentiment analysis.",
      },
      {
        id: "3",
        text: "Email alerts for detected scams.",
      },
      {
        id: "4",
        text: "Community reporting access.",
      },
    ],
  },
  {
    id: "2",
    plan: "Pro package",
    price: "$19.99",
    period: "/month",
    link: "#",
    button: "Contact Us",
    list: [
      {
        id: "1",
        text: "Real-time scam detection for up to 5 social media accounts.",
      },
      {
        id: "2",
        text: "Advanced sentiment analysis and scam trend reports.",
      },
      {
        id: "3",
        text: "Push notifications and email alerts.",
      },
      {
        id: "4",
        text: "Priority customer support.",
      },
    ],
  },
  {
    id: "3",
    plan: "Business Plan",
    price: "$49.99",
    period: "/month",
    link: "#",
    button: "Free Trial",
    list: [
      {
        id: "1",
        text: "Real-time scam detection for unlimited accounts.",
      },
      {
        id: "2",
        text: "Customizable alerts and team collaboration tools.",
      },
      {
        id: "3",
        text: "Historical scam analysis and detailed reports.",
      },
      {
        id: "4",
        text: "Dedicated account manager and 24/7 support.Ï",
      },
    ],
  },
];
export default function Pricing() {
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
    <section className={styles["pricing"]}>
      <div className={styles["pricing__shape"]}></div>
      <div className={styles["pricing__bg"]}></div>
      <div className="auto__container">
        <div className={styles["pricing__inner"]}>
          <div className={styles["pricing__inner-title"]}>
            <motion.h2 {...fadeInLeft(0.2)}>Pricing</motion.h2>
            <motion.p {...fadeInLeft(0.4)}>
              Whether you need ongoing support or a partner to evolve with you,
              our subscription plans keep your company thriving.
            </motion.p>
          </div>
          <div className={styles["pricing__inner-row"]}>
            {pricingList.map((item, index) => {
              return (
                <motion.div
                  {...fadeIn(index / 5)}
                  className={styles["pricingItem"]}
                  {...item}
                  key={index}
                >
                  <div className={styles["pricingItem__inner"]}>
                    <div className={styles["pricingItem__content"]}>
                      <h5>{item.plan}</h5>
                      <h3>
                        {item.price}
                        <span>{item.period}</span>
                      </h3>
                      <h6>Includes</h6>
                      <ul>
                        {item.list.map((item, index) => {
                          return (
                            <li {...item} key={index}>
                              <p className="ex">{item.text}</p>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                    <div className={styles["pricingItem__foot"]}>
                      <a href={item.link} className="button primary">
                        {item.button}
                      </a>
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
