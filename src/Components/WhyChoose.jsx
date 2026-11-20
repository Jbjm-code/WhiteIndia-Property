import styles from "../Styles/WhyChoose.module.css";
import { Link } from "react-router-dom";

import {
  FaUsers,
  FaHome,
  FaHandHoldingUsd,
  FaShieldAlt,
  FaHandshake,
  FaHeadset,
  FaArrowRight,
} from "react-icons/fa";

export default function WhyChoose() {
  return (
    <section
      className={styles.whyChoose}
      style={{ backgroundImage: "url('/why.webp')" }}
    >
      {/* Dark Overlay */}
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        {/* Right Content */}
        <div className={styles.content}>

          <span className={styles.smallTitle}>
           OUR ADVANTAGES
          </span>

          <h2 className={styles.heading}>
            Why Choose <span>Us?</span>
          </h2>

          <p className={styles.description}>
            Handpicked properties. Honest advice. Happy families.
          </p>

          {/* Card 1 */}
          <div className={styles.infoCard}>

            <div className={styles.iconBox}>
              <FaUsers />
            </div>

            <div>

              <h3>Trusted By Thousands</h3>

              <p>
                More than a thousand families have trusted us to
                find their dream homes. We provide a wide range of
                properties that suit your needs and budget.
              </p>

            </div>

          </div>

          {/* Card 2 */}

          <div className={styles.infoCard}>

            <div className={styles.iconBox}>
              <FaHome />
            </div>

            <div>

              <h3>Wide Range Of Properties</h3>

              <p>
                As a result of our experience in the market, we
                don't just provide lots of options of houses, but
                we also bring decades of market knowledge to every
                property search.
              </p>

            </div>

          </div>

          {/* Card 3 */}

          <div className={styles.infoCard}>

            <div className={styles.iconBox}>
              <FaHandHoldingUsd />
            </div>

            <div>

              <h3>Financing Made Easy</h3>

              <p>
                From signing the paperwork to closing the deal,
                our team guides you through every financial step
                so buying your dream home becomes simple.
              </p>

            </div>

          </div>

          {/* Bottom Features */}

          <div className={styles.features}>

                      {/* Feature 1 */}

          <div className={styles.featureItem}>

            <div className={styles.featureIcon}>
              <FaShieldAlt />
            </div>

            <div>

              <h4>Verified Properties</h4>

              <p>
                All properties are legally verified and
                completely authentic.
              </p>

            </div>

          </div>

          {/* Feature 2 */}

          <div className={styles.featureItem}>

            <div className={styles.featureIcon}>
              <FaHandshake />
            </div>

            <div>

              <h4>Expert Guidance</h4>

              <p>
                Get professional advice at every step of your
                home buying journey.
              </p>

            </div>

          </div>

          {/* Feature 3 */}

          <div className={styles.featureItem}>

            <div className={styles.featureIcon}>
              <FaHeadset />
            </div>

            <div>

              <h4>Dedicated Support</h4>

              <p>
                Our experienced team is always available
                before, during and after your purchase.
              </p>

            </div>

          </div>

          {/* Feature 4 */}

          <div className={styles.featureItem}>

            <div className={styles.featureIcon}>
              <FaShieldAlt />
            </div>

            <div>

              <h4>Transparent Deals</h4>

              <p>
                We believe in honesty, complete transparency
                and long-term customer relationships.
              </p>

            </div>

          </div>

        </div>

        {/* Button */}

       <div className={styles.buttonArea}> 

  <Link to="/properties" className={styles.exploreBtn}> 

    Explore Properties 

    <FaArrowRight /> 

  </Link> 

</div>

      </div>

    </div>

  </section>

  );
}