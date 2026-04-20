import styles from "./footer.module.scss";
import shape from "../../assets/images/footer/shape.svg";
import { instagram, linkedin, twitter } from "../SVG";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__shape"]}>
        <img src={shape} alt="" />
      </div>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-row"]}>
            <div className={styles["content"]}>
              <h2>
                Let’s get in <br />
                Touch
              </h2>
              <p>Fill the form or follow on:</p>
              <div className={styles["social"]}>
                <a href="#">{instagram}</a>
                <a href="#">{twitter}</a>
                <a href="#">{linkedin}</a>
              </div>
            </div>
            <form className={styles["form"]}>
              <div className={styles["input"]}>
                <input type="text" placeholder="Name" />
              </div>
              <div className={styles["input"]}>
                <input type="email" placeholder="Email" />
              </div>
              <div className={styles["input"]}>
                <textarea name="" id="" placeholder="Text" rows={7}></textarea>
              </div>
              <button type="submit" className="button primary">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className={styles["copy"]}>
        <div className="auto__container">
          <div className={styles["copy__inner"]}>
            <p className="ex">Copyright Ⓒ 2025 Scam Sentinel.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
