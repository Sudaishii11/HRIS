import React from "react";
import styles from "./modules/HeroSection.module.css";


const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1>
          The <span id={styles["span-part"]}>Smarter</span> Way to <br/> Manage Human Resource
        </h1>

        <p>
          SugboWorks HRIS helps you centralize employee information, attendance, recruitment, leave, payroll and more--making HR management easier.
        </p>
        <div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
