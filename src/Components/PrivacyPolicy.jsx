import styles from "./PrivacyPolicy.module.css";

const PrivacyPolicy = () => {
  return (
    <main className={styles.privacyPage}>

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <section className={styles.heroHeader}>

        <div className={styles.headerInner}>

          <span className={styles.brandLabel}>
            WHITEINDIA PROPERTY
          </span>

          <h1>
            Privacy <span>Policy</span>
          </h1>

          <div className={styles.headerLine}></div>

          <p className={styles.headerDescription}>
            Your privacy matters to us. This policy explains how
            WhiteIndia Property collects, uses, and protects your
            information.
          </p>

          <div className={styles.updatedDate}>
            Last Updated: <strong>9 October 2026</strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className={styles.contentWrapper}>

      


        {/* ===================================================
            01 INTRODUCTION
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              01
            </span>

            <div>
              <h2>Introduction</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            Welcome to WhiteIndia Property. We respect your privacy
            and are committed to keeping your personal information
            safe. This policy explains how we collect and use your
            information when you visit our website or contact us
            through Facebook, Instagram, WhatsApp, or other
            platforms.
          </p>

        </section>


        {/* ===================================================
            02 INFORMATION WE COLLECT
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              02
            </span>

            <div>
              <h2>Information We Collect</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            When you contact us, we may collect your name, mobile
            number, email address, property requirements, preferred
            location, and budget.
          </p>

        </section>


        {/* ===================================================
            03 HOW WE USE
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              03
            </span>

            <div>
              <h2>How We Use Your Information</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            We use your information to respond to enquiries, share
            property details, schedule visits, follow up regarding
            your requirements, and improve our services.
          </p>

        </section>


        {/* ===================================================
            04 INFORMATION PRIVACY
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              04
            </span>

            <div>
              <h2>Information Privacy</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            We value your trust and take reasonable steps to protect
            your information. We do not sell your personal
            information. We may share necessary details with
            authorized team members or property partners to assist
            with your enquiry.
          </p>

        </section>


        {/* ===================================================
            05 FACEBOOK & INSTAGRAM
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              05
            </span>

            <div>
              <h2>Facebook and Instagram Enquiries</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            When you submit an enquiry through our Facebook or
            Instagram advertisements, we use the information
            provided to understand your property requirements and
            contact you.
          </p>

        </section>


        {/* ===================================================
            06 YOUR RIGHTS
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              06
            </span>

            <div>
              <h2>Your Rights</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            You may contact us to request correction or deletion of
            your personal information, subject to applicable legal
            requirements. You may also request that we stop sending
            promotional messages.
          </p>

        </section>


        {/* ===================================================
            07 UPDATES
        =================================================== */}

        <section className={styles.policySection}>

          <div className={styles.sectionHeading}>

            <span className={styles.sectionNumber}>
              07
            </span>

            <div>
              <h2>Updates to This Policy</h2>
              <span className={styles.headingLine}></span>
            </div>

          </div>

          <p>
            We may update this policy when required. Any changes
            will be published on this page.
          </p>

        </section>


       


        {/* =====================================================
            TRUST MESSAGE
        ===================================================== */}

        <div className={styles.trustMessage}>

          <div className={styles.trustLine}></div>

          <p>
            Thank you for trusting
            <strong> WhiteIndia Property.</strong>
          </p>

          <div className={styles.trustLine}></div>

        </div>


        {/* =====================================================
            COPYRIGHT
        ===================================================== */}

        <div className={styles.policyCopyright}>

          © 2026 WhiteIndia Property. All Rights Reserved.

        </div>

      </div>

    </main>
  );
};

export default PrivacyPolicy;