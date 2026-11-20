import React, { useState } from "react";
import styles from "../Styles/cont.module.css";

const Contact = () => {

  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });


  // =====================================================
  // ERRORS
  // =====================================================

  const [errors, setErrors] = useState({});


  // =====================================================
  // SENDING STATE
  // =====================================================

  const [isSending, setIsSending] = useState(false);


  // =====================================================
  // SUCCESS MESSAGE
  // =====================================================

  const [successMessage, setSuccessMessage] = useState("");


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
// PHONE INPUT
// Only numbers allowed
// ===================================================

if (name === "phone") {

  // Remove anything except numbers
  newValue = value.replace(/[^0-9]/g, "");

  // Maximum 10 digits
  newValue = newValue.slice(0, 10);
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
  // MESSAGE INPUT
  // ===================================================

  if (name === "message") {

    newValue = value.slice(0, 500);

  }


  // ===================================================
  // UPDATE FORM DATA
  // ===================================================

  setFormData((prev) => ({
    ...prev,
    [name]: newValue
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

      nameError =
        "Please enter a valid name.";

    }


    if (nameValue.length > 50) {

      nameError =
        "Name cannot exceed 50 characters.";

    }


    setErrors((prev) => ({
      ...prev,
      name: nameError
    }));

  }

  // ===================================================
// LIVE PHONE VALIDATION
// ===================================================

if (name === "phone") {

  const phoneValue = newValue.trim();

  let phoneError = "";

  if (phoneValue) {

    if (phoneValue.length < 10) {

      phoneError =
        "Phone number must be exactly 10 digits.";

    } else if (!/^[6-9][0-9]{9}$/.test(phoneValue)) {

      phoneError =
        "Phone number must start with 6, 7, 8, or 9.";

    }

  }

  setErrors((prev) => ({
    ...prev,
    phone: phoneError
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

      const atCount =
        (emailValue.match(/@/g) || []).length;

      const dotCount =
        (emailValue.match(/\./g) || []).length;


      // =================================================
      // EXACTLY ONE @
      // =================================================

      if (atCount !== 1) {

        emailError =
          "Enter valid email";

      }


      // =================================================
      // EXACTLY ONE DOT
      // =================================================

      else if (dotCount !== 1) {

        emailError =
          "Enter valid email";

      }


      // =================================================
      // VALID EMAIL FORMAT
      // =================================================

      else if (
        !/^[A-Za-z0-9]+@[A-Za-z0-9]+\.[A-Za-z]{2,}$/.test(
          emailValue
        )
      ) {

        emailError =
          "Please enter a valid email address.";

      }


      // =================================================
      // EMAIL CANNOT START WITH @
      // =================================================

      else if (emailValue.startsWith("@")) {

        emailError =
          "Email cannot start with @.";

      }


      // =================================================
      // EMAIL CANNOT END WITH @
      // =================================================

      else if (emailValue.endsWith("@")) {

        emailError =
          "Email cannot end with @.";

      }


      // =================================================
      // EMAIL CANNOT START WITH DOT
      // =================================================

      else if (emailValue.startsWith(".")) {

        emailError =
          "Email cannot start with a dot.";

      }


      // =================================================
      // EMAIL CANNOT END WITH DOT
      // =================================================

      else if (emailValue.endsWith(".")) {

        emailError =
          "Email cannot end with a dot.";

      }

    }


    setErrors((prev) => ({
      ...prev,
      email: emailError
    }));

  }


  // ===================================================
  // MESSAGE ERROR REMOVE WHILE CORRECTING
  // ===================================================

  if (name === "message") {

    setErrors((prev) => ({
      ...prev,
      message: ""
    }));

  }


  // ===================================================
  // REMOVE SUBMIT ERROR
  // ===================================================

  setErrors((prev) => ({
    ...prev,
    submit: ""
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

      newErrors.name =
        "Name is required.";

    }

    else if (name.length < 2) {

      newErrors.name =
        "Name must be at least 2 characters.";

    }

    else if (name.length > 50) {

      newErrors.name =
        "Name cannot exceed 50 characters.";

    }

    else if (!/^[A-Za-z ]+$/.test(name)) {

      newErrors.name =
        "Please enter a valid name.";

    }

    // ===================================================
// PHONE VALIDATION
// ===================================================

const phone = formData.phone.trim();

if (!phone) {

  newErrors.phone =
    "Phone number is required.";

} else if (!/^[6-9][0-9]{9}$/.test(phone)) {

  newErrors.phone =
    "Phone number must be exactly 10 digits and start with 6, 7, 8, or 9.";

}

    // ===================================================
    // EMAIL VALIDATION
    // ===================================================

    const email = formData.email.trim();


    if (!email) {

      newErrors.email =
        "Email is required.";

    }

    else {

      // Count @ symbols
      const atCount =
        (email.match(/@/g) || []).length;


      // Count dots
      const dotCount =
        (email.match(/\./g) || []).length;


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
    // MESSAGE VALIDATION
    // ===================================================

    const message = formData.message.trim();


    if (!message) {

      newErrors.message =
        "Message is required.";

    }

    else if (message.length < 10) {

      newErrors.message =
        "Message must be at least 10 characters.";

    }

    else if (message.length > 500) {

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
    const validationErrors =
      validateForm();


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
        phone: "",
        email: "",
        message: ""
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


  // =====================================================
  // RETURN
  // =====================================================

  return (

    <div className={styles.wrapper}>

      <div className={styles.contactBox}>


        {/* =================================================
            LEFT IMAGE
        ================================================= */}

        <div className={styles.imageSection}>

          <img
            src="/phone.webp"
            alt="contact"
            className={styles.phoneImage}
          />

        </div>


        {/* =================================================
            RIGHT FORM
        ================================================= */}

        <div className={styles.formSection}>


          {/* HEADING */}

          <h2 className={styles.heading}>
            Need support?
          </h2>


          {/* SUB TEXT */}

          <p className={styles.subText}>
            Contact us if you need further assistance.
          </p>


          {/* =================================================
              SUCCESS MESSAGE
          ================================================= */}

       {successMessage && (
  <div className={styles.successPopupOverlay}>
    <div
      className={styles.successPopup}
      role="alert"
      aria-live="polite"
    >
      <div className={styles.successPopupContent}>
        <div className={styles.successIcon}>
          ✓
        </div>

        <div className={styles.successPopupText}>
          <strong>Success!</strong>
          <span>{successMessage}</span>
        </div>
      </div>

      <button
        type="button"
        className={styles.successPopupClose}
        onClick={() => setSuccessMessage("")}
        aria-label="Close success message"
      >
        ×
      </button>
    </div>
  </div>
)}


          {/* =================================================
              FORM
          ================================================= */}

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
          >


            {/* =================================================
                NAME
            ================================================= */}

            <div className={styles.fieldGroup}>

              <input
                type="text"
                name="name"
                placeholder="Name and surname"
                className={`${styles.input} ${
                  errors.name
                    ? styles.inputError
                    : ""
                }`}
                value={formData.name}
                onChange={handleChange}
                maxLength={50}
              />


              {/* NAME ERROR */}

              {errors.name && (

                <span className={styles.error}>
                  {errors.name}
                </span>

              )}

            </div>


            {/* =================================================
                EMAIL
            ================================================= */}

            <div className={styles.fieldGroup}>

              <input
                type="text"
                name="email"
                placeholder="Email"
                className={`${styles.input} ${
                  errors.email
                    ? styles.inputError
                    : ""
                }`}
                value={formData.email}
                onChange={handleChange}
                maxLength={100}
              />

  {/* EMAIL ERROR + EXAMPLE */}

              {errors.email && (

                <div className={styles.emailErrorBox}>

                  <span className={styles.error}>
                    {errors.email}
                  </span>

                  <span className={styles.emailExample}>
                    Example: yourname@gmail.com
                  </span>

                </div>

              )}

{/* =================================================
    PHONE
================================================= */}

<div className={styles.fieldGroup}>

  <input
    type="text"
    name="phone"
    placeholder="Phone number"
    className={`${styles.input} ${
      errors.phone
        ? styles.inputError
        : ""
    }`}
    value={formData.phone}
    onChange={handleChange}
    maxLength={10}
  />

  {/* PHONE ERROR */}

  {errors.phone && (

    <span className={styles.error}>
      {errors.phone}
    </span>

  )}

</div>

            

            </div>


            {/* =================================================
                MESSAGE
            ================================================= */}

            <div className={styles.messageFieldGroup}>

              <textarea
                name="message"
                placeholder="Please enter the details of your request."
                className={`${styles.textarea} ${
                  errors.message
                    ? styles.inputError
                    : ""
                }`}
                value={formData.message}
                onChange={handleChange}
                maxLength={500}
              ></textarea>


              {/* MESSAGE BOTTOM */}

              <div className={styles.messageBottom}>

                {errors.message && (

                  <span className={styles.error}>
                    {errors.message}
                  </span>

                )}


                <span className={styles.characterCount}>
                  {formData.message.length}/500
                </span>

              </div>

            </div>


            {/* =================================================
                SUBMIT ERROR
            ================================================= */}

            {errors.submit && (

              <span className={styles.error}>
                {errors.submit}
              </span>

            )}


            {/* =================================================
                SUBMIT BUTTON
            ================================================= */}

            <button
              type="submit"
              className={styles.button}
              disabled={isSending}
            >

              {isSending
                ? "SENDING..."
                : "SUBMIT"}

            </button>


          </form>

        </div>

      </div>

    </div>

  );

};

export default Contact;