import React from "react";
import styles from "../Styles/WhyChooseUs.module.css";
import { FaHome, FaHandshake, FaBuilding, FaShieldAlt } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        
        {/* LEFT SIDE IMAGE */}
        <div className={styles.imageSection}>
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Property"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.contentSection}>
          <p className={styles.smallTitle}>Why Choose Us</p>

          <div className={styles.headingRow}>
            <h2>
              Get More Value Out Of <br /> Your Properties
            </h2>

            <button className={styles.joinBtn}>
              Join Us Now ↗
            </button>
          </div>

          <div className={styles.list}>
            
            <div className={styles.item}>
              <FaHome className={styles.icon} />
              <div>
                <h4>Trusted Experts</h4>
                <p>
                  We understand energy isn’t your primary business. As your advocate and consultant, we'll help you craft
                </p>
              </div>
            </div>

            <div className={styles.item}>
              <FaHandshake className={styles.icon} />
              <div>
                <h4>Long Term Vision</h4>
                <p>
                  Long lasting energy infrastructure demands a long term partner. We provide full service lifecycle
                </p>
              </div>
            </div>

            <div className={styles.item}>
              <FaBuilding className={styles.icon} />
              <div>
                <h4>Relationship Focused</h4>
                <p>
                  We're focused on delivering a transparent, industry leading client experience.
                </p>
              </div>
            </div>

            <div className={styles.item}>
              <FaShieldAlt className={styles.icon} />
              <div>
                <h4>Outcome Oriented</h4>
                <p>
                  Maximizing your value capture requires that we sweat the details.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;