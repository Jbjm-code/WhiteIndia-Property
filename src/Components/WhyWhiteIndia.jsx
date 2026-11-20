import React from "react";
import styles from "../Styles/WhyWhiteIndia.module.css";

import {
  FaAward,
  FaHandshake,
  FaComments,
  FaGlobeAsia,
  FaBuilding,
  FaCogs,
} from "react-icons/fa";

const features = [
  {
    icon: <FaAward />,
    title: "Our Experience",
    desc: "Years of proven real estate success, offering expert insights and reliable property solutions.",
  },
  {
    icon: <FaHandshake />,
    title: "Customer Focused Approach",
    desc: "Your goals are our priority. We provide personalized guidance and complete transparency.",
  },
  {
    icon: <FaComments />,
    title: "Seasoned Consultants",
    desc: "Experienced professionals helping you make confident and informed property decisions.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Local & International",
    desc: "Whether local or global investments, we deliver comprehensive real estate services.",
  },
  {
    icon: <FaBuilding />,
    title: "The Biggest Choice Of Properties",
    desc: "Browse premium residential and commercial properties tailored to every budget.",
  },
  {
    icon: <FaCogs />,
    title: "Full Service Solution",
    desc: "From property search to documentation and post-sale support, we handle everything.",
  },
];

export default function WhyWhiteIndia() {
  return (
    <section className={styles.whySection}>

      <div className={styles.blurOne}></div>
      <div className={styles.blurTwo}></div>

      <div className={styles.container}>

        

        <h2 className={styles.heading}>
          Why <span>WhiteIndia?</span>
        </h2>

        <div className={styles.line}></div>

        <p className={styles.description}>
          Choose us for real estate excellence. With a proven track record,
          unparalleled expertise and personalized solutions, we transform your
          property dreams into reality.
        </p>

        {/* ================= Cards ================= */}

        <div className={styles.grid}>

          {features.map((item, index) => (

            <div className={styles.card} key={index}>

              <div className={styles.iconCircle}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <div className={styles.smallLine}></div>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      

      </div>

    </section>
  );
}