import React, { useState } from "react";

import styles from "../Styles/Touch.module.css";

export default function Touch() {
  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // =====================================================
  // ERRORS
  // =====================================================

  const [errors, setErrors] = useState({});

  // =====================================================
  // SUCCESS MESSAGE
  // =====================================================

  const [successMessage, setSuccessMessage] = useState("");

  // =====================================================
  // SENDING STATE
  // =====================================================

  const [isSending, setIsSending] = useState(false);

  // =====================================================
  // HANDLE INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    // ===================================================
    // NAME INPUT
    // Only letters and spaces allowed
    // ===================================================

    if (name === "name") {
      // Remove numbers and all special characters
      newValue = value.replace(/[^A-Za-z ]/g, "");

      // Maximum 50 characters
      newValue = newValue.slice(0, 50);
    }

    // ===================================================
    // EMAIL INPUT
    // Only letters, numbers, @ and . allowed
    // ===================================================

    if (name === "email") {
      // Remove all unwanted special characters
      newValue = value.replace(/[^A-Za-z0-9@.]/g, "");

      // Allow only ONE @ symbol
      const atParts = newValue.split("@");

      if (atParts.length > 2) {
        newValue =
          atParts[0] +
          "@" +
          atParts
            .slice(1)
            .join("")
            .replace(/@/g, "");
      }

      // Allow only ONE dot
      const dotParts = newValue.split(".");

      if (dotParts.length > 2) {
        newValue =
          dotParts[0] +
          "." +
          dotParts
            .slice(1)
            .join("")
            .replace(/\./g, "");
      }

      // Maximum 100 characters
      newValue = newValue.slice(0, 100);
    }

    // ===================================================
    // PHONE INPUT
    // ===================================================

    if (name === "phone") {
      // Allow only numbers
      newValue = value.replace(/[^0-9]/g, "");

      // Maximum 10 digits
      newValue = newValue.slice(0, 10);
    }

    // ===================================================
    // MESSAGE INPUT
    // ===================================================

    if (name === "message") {
      // Maximum 500 characters
      newValue = value.slice(0, 500);
    }

    // ===================================================
    // UPDATE FORM DATA
    // ===================================================

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // ===================================================
    // REMOVE SUCCESS MESSAGE
    // ===================================================

    setSuccessMessage("");

    // ===================================================
    // LIVE NAME VALIDATION
    // ===================================================

    if (name === "name") {
      const nameValue = newValue.trim();

      let nameError = "";

      if (nameValue && !/^[A-Za-z ]+$/.test(nameValue)) {
        nameError = "Please enter a valid name.";
      }

      if (nameValue.length > 50) {
        nameError = "Name cannot exceed 50 characters.";
      }

      setErrors((prev) => ({
        ...prev,
        name: nameError,
      }));
    }

    // ===================================================
    // LIVE EMAIL VALIDATION
    // ===================================================

    if (name === "email") {
      const emailValue = newValue.trim();

      let emailError = "";

      // Only validate when user has entered something
      if (emailValue) {
        const atCount = (emailValue.match(/@/g) || []).length;

        const dotCount = (emailValue.match(/\./g) || []).length;

        // =================================================
        // EXACTLY ONE @
        // =================================================

        if (atCount !== 1) {
          emailError = "Enter valid email";
        }

        // =================================================
        // EXACTLY ONE DOT
        // =================================================

        else if (dotCount !== 1) {
          emailError = "Enter valid email";
        }

        // =================================================
        // VALID EMAIL FORMAT
        // =================================================

        else if (
          !/^[A-Za-z0-9]+@[A-Za-z0-9]+\.[A-Za-z]{2,}$/.test(
            emailValue
          )
        ) {
          emailError = "Please enter a valid email address.";
        }

        // =================================================
        // EMAIL CANNOT START WITH @
        // =================================================

        else if (emailValue.startsWith("@")) {
          emailError = "Email cannot start with @.";
        }

        // =================================================
        // EMAIL CANNOT END WITH @
        // =================================================

        else if (emailValue.endsWith("@")) {
          emailError = "Email cannot end with @.";
        }

        // =================================================
        // EMAIL CANNOT START WITH DOT
        // =================================================

        else if (emailValue.startsWith(".")) {
          emailError = "Email cannot start with a dot.";
        }

        // =================================================
        // EMAIL CANNOT END WITH DOT
        // =================================================

        else if (emailValue.endsWith(".")) {
          emailError = "Email cannot end with a dot.";
        }
      }

      setErrors((prev) => ({
        ...prev,
        email: emailError,
      }));
    }

    // ===================================================
    // PHONE ERROR REMOVE WHILE CORRECTING
    // ===================================================

   // ===================================================
// PHONE VALIDATION
// ===================================================

if (name === "phone") {
  const phoneValue = newValue.trim();

  let phoneError = "";

  if (phoneValue) {
    if (phoneValue.length < 10) {
      phoneError = "Phone number must be exactly 10 digits.";
    } else if (!/^[6-9][0-9]{9}$/.test(phoneValue)) {
      phoneError =
        "Phone number must start with 6, 7, 8, or 9.";
    }
  }

  setErrors((prev) => ({
    ...prev,
    phone: phoneError,
  }));
}

    // ===================================================
    // MESSAGE ERROR REMOVE WHILE CORRECTING
    // ===================================================

    if (name === "message") {
      setErrors((prev) => ({
        ...prev,
        message: "",
      }));
    }

    // ===================================================
    // REMOVE SUBMIT ERROR
    // ===================================================

    setErrors((prev) => ({
      ...prev,
      submit: "",
    }));
  };

  // =====================================================
  // FORM VALIDATION
  // =====================================================

  const validateForm = () => {
    const newErrors = {};

    // ===================================================
    // NAME VALIDATION
    // ===================================================

    const name = formData.name.trim();

    if (!name) {
      newErrors.name = "Name is required.";
    } else if (name.length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    } else if (name.length > 50) {
      newErrors.name = "Name cannot exceed 50 characters.";
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      newErrors.name = "Please enter a valid name.";
    }

    // ===================================================
    // EMAIL VALIDATION
    // ===================================================

    const email = formData.email.trim();

    if (!email) {
      newErrors.email = "Email is required.";
    } else {
      // Count @ symbols
      const atCount = (email.match(/@/g) || []).length;

      // Count dots
      const dotCount = (email.match(/\./g) || []).length;

      // =================================================
      // EXACTLY ONE @
      // =================================================

      if (atCount !== 1) {
        newErrors.email =
          "Email must contain exactly one @ symbol.";
      }

      // =================================================
      // EXACTLY ONE DOT
      // =================================================

      else if (dotCount !== 1) {
        newErrors.email =
          "Email must contain exactly one dot (.).";
      }

      // =================================================
      // ONLY LETTERS / NUMBERS / @ / DOT
      // =================================================

      else if (
        !/^[A-Za-z0-9]+@[A-Za-z0-9]+\.[A-Za-z]{2,}$/.test(
          email
        )
      ) {
        newErrors.email =
          "Please enter a valid email address.";
      }

      // =================================================
      // EMAIL START
      // =================================================

      else if (email.startsWith("@")) {
        newErrors.email =
          "Email cannot start with @.";
      }

      // =================================================
      // EMAIL END
      // =================================================

      else if (email.endsWith("@")) {
        newErrors.email =
          "Email cannot end with @.";
      }

      // =================================================
      // DOT START
      // =================================================

      else if (email.startsWith(".")) {
        newErrors.email =
          "Email cannot start with a dot.";
      }

      // =================================================
      // DOT END
      // =================================================

      else if (email.endsWith(".")) {
        newErrors.email =
          "Email cannot end with a dot.";
      }
    }

    // ===================================================
    // PHONE VALIDATION
    // ===================================================

   // ===================================================
// PHONE VALIDATION
// ===================================================

const phone = formData.phone.trim();

if (!phone) {
  newErrors.phone = "Phone number is required.";
} else if (!/^[6-9][0-9]{9}$/.test(phone)) {
  newErrors.phone =
    "Phone number must be exactly 10 digits and start with 6, 7, 8, or 9.";
}
    // ===================================================
    // MESSAGE VALIDATION
    // ===================================================

    const message = formData.message.trim();

    if (!message) {
      newErrors.message = "Message is required.";
    } else if (message.length < 10) {
      newErrors.message =
        "Message must be at least 10 characters.";
    } else if (message.length > 500) {
      newErrors.message =
        "Message cannot exceed 500 characters.";
    }

    return newErrors;
  };

  // =====================================================
  // HANDLE SUBMIT
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove previous success message
    setSuccessMessage("");

    // Validate form
    const validationErrors = validateForm();

    // Stop submission if validation fails
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Clear errors
    setErrors({});

    // Start sending
    setIsSending(true);

    try {
      // =================================================
      // SEND EMAIL USING EMAILJS
      // Same EmailJS configuration as Contact page
      // =================================================
const response = await fetch(
  "https://whiteindiaproperty.azurewebsites.net/api/Contact",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    }),
  }
);

const data = await response.json();

if (!response.ok) {
  throw new Error(
    data.message || "Unable to send the email."
  );
}
  

      // =================================================
      // SUCCESS
      // =================================================

     setSuccessMessage(
  "Mail sent successfully! We will contact you soon."
);

setTimeout(() => {
  setSuccessMessage("");
}, 5000);

      // =================================================
      // CLEAR FORM
      // =================================================

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      // Clear errors
      setErrors({});

    } catch (error) {
      console.error(
        "Email sending failed:",
        error
      );

      console.log(
        "Status:",
        error.status
      );

      console.log(
        "Message:",
        error.text
      );

      setErrors({
        submit:
          "Unable to send the mail. Please try again later."
      });

    } finally {
      setIsSending(false);
    }
  };


  return (
    <div className={styles.touchPage}>

      {/* =====================================================
          HERO / TOP SECTION
      ===================================================== */}

      <section className={styles.introSection}>

        <div className={styles.introContent}>

          <h1>We’re Here to Help</h1>

          <div className={styles.goldDivider}>
            <span></span>
            <i></i>
            <span></span>
          </div>

          <p>
            Have a question or need assistance? Fill out the form or reach out
            to us using the details below. Our team will get back to you as
            soon as possible.
          </p>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTACT CARD
      ===================================================== */}

      <section className={styles.contactWrapper}>

        <div className={styles.contactCard}>

          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div className={styles.contactInfo}>

            <h2>Contact Information</h2>

            <div className={styles.smallGoldLine}></div>


            {/* ADDRESS */}

            <div className={styles.infoItem}>

              <div className={styles.iconCircle}>
                <span>⌖</span>
              </div>

              <div className={styles.infoText}>

                <h3>Address</h3>

                <p>
                  Shop 102,
                  <br />
                  R6 Commercial,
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

            </div>


            <div className={styles.infoSeparator}></div>


            {/* PHONE */}

            <div className={styles.infoItem}>

              <div className={styles.iconCircle}>
                <span>☎</span>
              </div>

              <div className={styles.infoText}>

                <h3>Phone</h3>

                <p>
                  +91 94217 92651
                  <br />
                  WED–MON 10:00 AM – 07:00 PM
                  <br />

                  <span className={styles.infoText}>
                    <strong>TUE: </strong>
                    Closed
                  </span>
                </p>

              </div>

            </div>


            <div className={styles.infoSeparator}></div>


            {/* EMAIL */}

            <div className={styles.infoItem}>

              <div className={styles.iconCircle}>
                <span>✉</span>
              </div>

              <div className={styles.infoText}>

                <h3>Email</h3>

                <p>
                  info@whiteindiaproperty.com
                 
                </p>

              </div>

            </div>


            <div className={styles.infoSeparator}></div>


            {/* WEBSITE */}

            <div className={styles.infoItem}>

              <div className={styles.iconCircle}>
                <span>◎</span>
              </div>

              <div className={styles.infoText}>

                <h3>Website</h3>

                <p>
                  https://whiteindiaproperty.com/
                  <br />
                  Visit our website for more information.
                </p>

              </div>

            </div>


            {/* PHONE IMAGE */}

            <img
              src="/phone.webp"
              alt="Telephone"
              className={styles.phoneImage}
            />

          </div>


          {/* =================================================
              VERTICAL DIVIDER
          ================================================= */}

          <div className={styles.verticalDivider}></div>


          {/* =================================================
              RIGHT FORM
          ================================================= */}

          <div className={styles.formSection}>

            <div className={styles.formCard}>

              <h2>Send Us a Message</h2>

              <div className={styles.formGoldLine}></div>

              <p className={styles.formIntro}>
                Please fill in the details below and we will get back to you.
              </p>


              {/* =================================================
                  SUCCESS MESSAGE
              ================================================= */}

         {successMessage && (
  <div className={styles["success-popup"]}>
    
    <span>{successMessage}</span>

    <button
      type="button"
      className={styles["success-popup-close"]}
      onClick={() => setSuccessMessage("")}
      aria-label="Close"
    >
      ×
    </button>

  </div>
)}


              <form
                onSubmit={handleSubmit}
                noValidate
              >

                {/* =================================================
                    NAME
                ================================================= */}

                <div
                  style={{
                    marginBottom: "15px",
                  }}
                >

                  <input
                    type="text"
                    name="name"
                    placeholder="Name and surname"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={50}
                    style={{
                      border: errors.name
                        ? "1px solid red"
                        : undefined,
                    }}
                  />

                  {errors.name && (
                    <span
                      style={{
                        display: "block",
                        color: "red",
                        fontSize: "13px",
                        marginTop: "5px",
                      }}
                    >
                      {errors.name}
                    </span>
                  )}

                </div>


                {/* =================================================
                    EMAIL
                ================================================= */}

                <div
                  style={{
                    marginBottom: "15px",
                  }}
                >

                  <input
                    type="text"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={100}
                    style={{
                      border: errors.email
                        ? "1px solid red"
                        : undefined,
                    }}
                  />

                  {errors.email && (
                    <div
                      style={{
                        marginTop: "5px",
                      }}
                    >

                      <span
                        style={{
                          display: "block",
                          color: "red",
                          fontSize: "13px",
                        }}
                      >
                        {errors.email}
                      </span>

                      <span
                        style={{
                          display: "block",
                          color: "#777",
                          fontSize: "12px",
                          marginTop: "3px",
                        }}
                      >
                        Example: yourname@gmail.com
                      </span>

                    </div>
                  )}

                </div>


                {/* =================================================
                    PHONE
                ================================================= */}

                <div
                  style={{
                    marginBottom: "15px",
                  }}
                >

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    style={{
                      border: errors.phone
                        ? "1px solid red"
                        : undefined,
                    }}
                  />

                  {errors.phone && (
                    <span
                      style={{
                        display: "block",
                        color: "red",
                        fontSize: "13px",
                        marginTop: "5px",
                      }}
                    >
                      {errors.phone}
                    </span>
                  )}

                </div>


                {/* =================================================
                    MESSAGE
                ================================================= */}

                <div
                  style={{
                    marginBottom: "15px",
                  }}
                >

                  <div
                    className={styles.messageWrapper}
                  >

                    <textarea
                      name="message"
                      placeholder="Please enter the details of your request."
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={500}
                      style={{
                        border: errors.message
                          ? "1px solid red"
                          : undefined,
                      }}
                    />

                    <span className={styles.characterCount}>
                      {formData.message.length}/500
                    </span>

                  </div>

                  {errors.message && (
                    <span
                      style={{
                        display: "block",
                        color: "red",
                        fontSize: "13px",
                        marginTop: "5px",
                      }}
                    >
                      {errors.message}
                    </span>
                  )}

                </div>


                {/* =================================================
                    SUBMIT ERROR
                ================================================= */}

                {errors.submit && (
                  <span
                    style={{
                      display: "block",
                      color: "red",
                      fontSize: "13px",
                      marginBottom: "10px",
                    }}
                  >
                    {errors.submit}
                  </span>
                )}


                {/* =================================================
                    SUBMIT BUTTON
                ================================================= */}

                <button
                  type="submit"
                  disabled={isSending}
                >
                  {isSending ? "SENDING..." : "SUBMIT REQUEST"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}