import styles from "../Styles/Footer.module.css";
import { Link } from "react-router-dom";

const logo = "/logo.png";
const footerCircleLogo = "/urllogo.png";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaUsers,
} from "react-icons/fa";

export default function Footer({ onlyBottomBar = false }) {
  return (
    <footer className={styles.footer}>

      {!onlyBottomBar && (
        <>
          {/* =====================================================
              TOP DIVIDER
          ===================================================== */}

          <div className={styles.topDivider}>

            <div className={styles.logoCircle}>

              <img
                src={footerCircleLogo}
                alt="WhiteIndia"
              />

            </div>

          </div>


          {/* =====================================================
              MAIN FOOTER
          ===================================================== */}

          <div className={styles.container}>

            {/* ===================================================
                COMPANY
            =================================================== */}

            <div className={styles.company}>

              <div className={styles.companyContent}>

                <Link
                  to="/"
                  className={styles.logoLink}
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                >

                  <img
                    src={logo}
                    alt="WhiteIndia"
                    className={styles.footerLogo}
                  />

                </Link>

                <p className={styles.companyTagline}>
                  Your Trusted Partner
                  <br />
                  in Premium Real Estate
                </p>

              </div>

            </div>


            {/* ===================================================
                ADDRESS
            =================================================== */}

            <div className={styles.column}>

              <div className={styles.iconCircle}>
                <FaMapMarkerAlt />
              </div>

              <h3>Address</h3>

              <p>
                Shop 102, R6 Commercial,
                <br />
                Life Republic Township,
                <br />
                Marunji,
                <br />
                Hinjewadi,
                <br />
                Pune - 411057
              </p>

            </div>


            {/* ===================================================
                CONTACT
            =================================================== */}

            <div className={styles.column}>

              <div className={styles.iconCircle}>
                <FaPhoneAlt />
              </div>

              <h3>Contact</h3>

              <p className={styles.infoText}>
                <strong>Phone:</strong>
                <br />
                +91 94217 92651
              </p>

              <p className={styles.infoText}>
                <strong>Email:</strong>
                <br />
                info@whiteindiaproperty.com
              </p>

            </div>


            {/* ===================================================
                OPENING HOURS
            =================================================== */}

            <div className={styles.column}>

              <div className={styles.iconCircle}>
                <FaClock />
              </div>

              <h3>Opening Hours</h3>

              <p
                className={`${styles.infoText} ${styles.openingHours}`}
              >
                <strong>WED–MON:</strong>
                <br />
                10:00 AM – 07:00 PM
              </p>

              <p className={styles.infoText}>
                <strong>Closed:</strong>{" "}
                Tuesday
              </p>

            </div>


            {/* ===================================================
                FOLLOW US
            =================================================== */}

            <div className={styles.column}>

              <div className={styles.iconCircle}>
                <FaUsers />
              </div>

              <h3>Follow Us</h3>

              <div className={styles.social}>

                <a
                  href="https://www.linkedin.com/company/white-india-property/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhiteIndia Property LinkedIn"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://www.instagram.com/whiteindia_property/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhiteIndia Property Instagram"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://business.facebook.com/latest/home?asset_id=102858252497899"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhiteIndia Property Facebook"
                >
                  <FaFacebookF />
                </a>

              </div>

            </div>

          </div>


          {/* =====================================================
              SKYLINE
          ===================================================== */}

          <div className={styles.skyline}></div>

        </>
      )}


      {/* =====================================================
          BOTTOM BAR
      ===================================================== */}

    {/* =====================================================
    BOTTOM BAR
===================================================== */}

<div className={styles.bottomBar}>

  {/* Privacy Policy - Left Side */}
  <Link
  to="/privacy-policy"
  className={styles.policyLink}
>
  Privacy Policy
</Link>

  {/* Copyright - Center */}
  <p>
    © {new Date().getFullYear()}{" "}
    <strong>WhiteIndia Property</strong>.
    All Rights Reserved.
  </p>

</div>

    </footer>
  );
}