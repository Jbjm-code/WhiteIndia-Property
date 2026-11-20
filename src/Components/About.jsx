import styles from "../Styles/About.module.css";
import { Link } from "react-router-dom";
import WhyChoose from "./WhyChoose";
import {
  FaGlobe,
  FaChartLine,
  FaHandshake,
   FaHome,
  FaUsers,
  FaBriefcase,
  FaSmile,
   FaEye,
  FaBullseye,
  FaBuilding,
    FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import WhyWhiteIndia from "./WhyWhiteIndia";

export default function About() {
  return (
    <>
      
      {/* ================= ABOUT SECTION STARTS HERE ================= */}

      <section className={styles.aboutSection}>

        <div className={styles.container}>

          {/* Left Content */}

          <div className={styles.aboutContent}>

            <span className={styles.smallHeading}>
              ABOUT US
            </span>

            <h2>
              We are redefining real estate experience in
              <span> Pune </span>
            </h2>

            <div className={styles.headingLine}></div>

            {/* Continue in Part 1B */}

            <p>
              We are pleased to introduce ourselves as one of the
              leading real estate consultants providing consultancy
              in residential and commercial projects across Pune .Since 2019, we have helped thousands of
              families find their dream homes with confidence.
            </p>

            <p>
              Our organization consists of experienced real estate
              professionals specializing in residential,
              commercial, investment, and luxury properties. We
              focus on transparency, market expertise, and
              long-term customer relationships.
            </p>

            <p>
              Our relocation services help individuals,
              corporates, NRIs and investors find the best
              opportunities through our extensive network and local
              market knowledge.
            </p>

            <div className={styles.aboutFeatures}>

              <div className={styles.feature}>
                <FaCheckCircle />
                <span>100% Verified Projects</span>
              </div>

              <div className={styles.feature}>
                <FaCheckCircle />
                <span>Certified RERA Consultants</span>
              </div>

              <div className={styles.feature}>
                <FaCheckCircle />
                <span>Professional Property Advisors</span>
              </div>

              <div className={styles.feature}>
                <FaCheckCircle />
                <span>Trusted After-Sales Support</span>
              </div>

            </div>

          </div>

          {/* Right Image */}

          <div className={styles.aboutImage}>

            <img
              src="/about.webp"
              alt="WhiteIndia Team"
            />

          </div>

        </div>

      </section>

      {/* ===========================
          RERA SECTION
      =========================== */}

      <section className={styles.reraSection}>

        <div className={styles.container}>

          <div className={styles.reraCard}>

            <div className={styles.reraIcon}>
              <img
                src="/cer.png"
                alt="Certificate"
              />
            </div>

            <div className={styles.reraText}>

  <p>
    <span>Certified RERA Agent –</span>

    MahaRERA No.:

    <strong> A52100017456</strong>

  </p>

</div>

          </div>

        </div>

      </section>

      {/* ===========================
          FEATURE CARDS
      =========================== */}

      <section className={styles.services}>

        <div className={styles.container}>

          <div className={styles.serviceCard}>

           <div className={styles.serviceIcon}>
        <FaGlobe />
    </div>

            <h3>
              Technology Driven Approach
            </h3>

            <p>
              Smart property solutions backed by modern technology,
              analytics and market research.
            </p>

          </div>

          <div className={styles.serviceCard}>

    <div className={styles.serviceIcon}>
        <FaChartLine />
    </div>

    <h3>State Of The Art Marketing</h3>

    <p>
        Innovative digital marketing strategies that maximize
        visibility and property reach.
    </p>

</div>

          <div className={styles.serviceCard}>

    <div className={styles.serviceIcon}>
        <FaHandshake />
    </div>

    <h3>Bespoke Service</h3>

    <p>
        Personalized property search tailored according to
        every customer's requirements.
    </p>

</div>

        </div>

      </section>

      {/* ===== Vision & Mission Starts Here ===== */}

            {/* ===========================
          VISION & MISSION
      =========================== */}

     <section className={styles.visionMission}>

    <div className={styles.vmWrapper}>

        {/* Vision */}

        <div className={styles.vmCard}>

            <FaEye className={styles.bgIcon}/>

            <h2>
                Our <span>Vision</span>
            </h2>

            <div className={styles.vmLine}></div>

            <p>
                Transparency in transactions and uniformity. We have a forte in real estate advisory and believe every buying experience should be simple and successful.
            </p>

            <p>
                The driving force behind us is customer satisfaction, credibility and professionalism.
            </p>

        </div>

        {/* Center Circle */}

        <div className={styles.centerCircle}>

            <FaBuilding/>

        </div>

        {/* Mission */}

        <div className={styles.vmCard}>

            <FaBullseye className={styles.bgIcon}/>

            <h2>
                Our <span>Mission</span>
            </h2>

            <div className={styles.vmLine}></div>

            <p>
                We believe every experience to make a dream home should be a simple and successful transformation.
            </p>

            <p>
                We continue building a dynamic market landscape through innovative strategies and modern technology.
            </p>

        </div>

    </div>

</section>

      {/* ===========================
          STATS
      =========================== */}

      <section className={styles.statsSection}>

        <div className={styles.container}>

         <div className={styles.statCard}>

    <div className={styles.statIcon}>
        <FaHome />
    </div>

    <h2>500+</h2>

    <h4>Properties Sold</h4>

    <p>Across Pune </p>

</div>

         <div className={styles.statCard}>

    <div className={styles.statIcon}>
        <FaUsers />
    </div>

    <h2>20+</h2>

    <h4>Team of</h4>

    <p>Professionals</p>

</div>

          <div className={styles.statCard}>

    <div className={styles.statIcon}>
        <FaBriefcase />
    </div>

    <h2>6+</h2>

    <h4>Years Experience</h4>

    <p>In Real Estate</p>

</div>

          <div className={styles.statCard}>

    <div className={styles.statIcon}>
        <FaSmile />
    </div>

    <h2>1200+</h2>

    <h4>Happy Clients</h4>

    <p>Trust Our Services</p>

</div>

        </div>

      </section>
<WhyWhiteIndia />
    </>
  );
}