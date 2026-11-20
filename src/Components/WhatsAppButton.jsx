import React from "react";
import styles from "../Styles/WhatsAppButton.module.css";

const WhatsAppButton = () => {

  // =====================================================
  // WHATSAPP NUMBER
  // Country code ke saath number likho
  // + ya spaces mat lagao
  // Example: India = 91 + 10 digit number
  // =====================================================

  const phoneNumber = "919421792651";

  // =====================================================
  // OPTIONAL PRE-FILLED MESSAGE
  // =====================================================

  const message =
    "Hello WhiteIndia Property, I am interested in your properties. Please share more details.";

  // =====================================================
  // WHATSAPP URL
  // =====================================================

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappButton}
      aria-label="Chat with us on WhatsApp"
    >

      {/* Pulse Ring */}
      <span className={styles.pulse}></span>

      {/* WhatsApp Icon */}
      <span className={styles.iconWrapper}>
  <img
    src="/whatsapp.png"
    alt="WhatsApp"
    className={styles.whatsappIcon}
  />
</span>

      {/* Text */}
      <span className={styles.whatsappText}>
        Chat with us
      </span>

    </a>
  );
};

export default WhatsAppButton;