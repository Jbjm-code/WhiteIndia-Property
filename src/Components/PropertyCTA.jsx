import React from "react";
import styles from "../Styles/PropertyCTA.module.css";
import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const PropertyCTA = () => {
  return (
    <section className={styles.container}>

        {/* LEFT CONTENT */}
        <div className={styles.left}>
          <span className={styles.tag}>
            Exploring Unique Homes in the Real Estate Market
          </span>

          <h2>
            Looking To Buy A <br /> Property?
          </h2>
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.right}>
          <div className={styles.phoneBox}>
            <FaPhoneAlt className={styles.icon} />
            <span>+91 94217 92651</span>
          </div>

        <Link to="/properties" className={styles.ctaBtn}>
  Find Premium Property
</Link>
        </div>

    </section>
  );
};

export default PropertyCTA;