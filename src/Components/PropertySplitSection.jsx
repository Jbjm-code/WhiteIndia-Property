import styles from "../Styles/PropertySplitSection.module.css";
import { Link } from "react-router-dom";

function PropertySplitSection() {
  return (
    <section className={styles.wrapper}>
      
      {/* LEFT CARD */}

      <div className={styles.card}>
        <img
          src="/projects/properties.webp"
          alt="Sell Property"
        />

        <div className={styles.overlay}></div>

        <div className={styles.content}>
          <h2>Rent Property</h2>

          <p>
            Maximize your property's value with our expert selling
            strategies and personalized service.
          </p>

          <Link to="/touch" className={styles.arrowBtn}>→</Link>
        </div>
      </div>


      {/* RIGHT CARD */}

      <div className={styles.card}>
        <img
          src="/properties/p2.webp"
          alt="Buy Property"
        />

        <div className={styles.overlay}></div>

        <div className={styles.content}>
          <h2>Buy Property</h2>

          <p>
            Find your perfect home with our expert guidance and
            tailored property options.
          </p>

         <Link to="/touch" className={styles.arrowBtn}>→</Link>
        </div>
      </div>

    </section>
  );
}

export default PropertySplitSection;