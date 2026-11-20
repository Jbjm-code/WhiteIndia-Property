import React, { useRef } from "react";
import styles from "../Styles/testimonial.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaHome,
  FaHandshake,
  FaUsers,
  FaStar,
} from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    icon: <FaHome />,
    name: "AJAY PAWAR",
    role: "Home Buyer",
    review:
      "WhiteIndia Property helped me find my dream home. The team was very professional, and the entire process was smooth.",
  },
  {
    id: 2,
    icon: <FaHandshake />,
    name: "KUNAL KUMAR",
    role: "Investor",
    review:
      "Great service! The staff was always available to answer my questions and provided valuable insights throughout the process.",
  },
  {
    id: 3,
    icon: <FaUsers />,
    name: "VIVEK JADHAV",
    role: "Home Seller",
    review:
      "I couldn't be happier with my experience with WhiteIndia Property. They truly care about their clients!",
  },
  {
    id: 4,
    icon: <FaHome />,
    name: "PRIYA SHARMA",
    role: "Property Buyer",
    review:
      "Excellent support from start to finish. Their team understood exactly what I needed and guided me perfectly.",
  },
];

export default function Testimonials() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className={styles.testimonials}>

      <div className={styles.blur1}></div>
      <div className={styles.blur2}></div>

      <div className={styles.container}>

        <span className={styles.subHeading}>
          TESTIMONIALS
        </span>

        <h2 className={styles.heading}>
          What Our <span>Clients</span> Say
        </h2>

        <div className={styles.headingLine}></div>

        <p className={styles.desc}>
          Real stories from real people who have experienced the
          WhiteIndia difference.
        </p>

        <button
          ref={prevRef}
          className={`${styles.navBtn} ${styles.prev}`}
        >
          <FaChevronLeft />
        </button>

        <button
          ref={nextRef}
          className={`${styles.navBtn} ${styles.next}`}
        >
          <FaChevronRight />
        </button>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
         
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          className={styles.slider}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className={styles.card}>

                <div className={styles.quote}>
                  <FaQuoteLeft />
                </div>

                <div className={styles.rating}>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p className={styles.review}>
                  "{item.review}"
                </p>

                <div className={styles.bottomShape}></div>

                <div className={styles.userSection}>

                  <div className={styles.iconCircle}>
                    {item.icon}
                  </div>

                  <div>

                    <h3>{item.name}</h3>

                    <span>{item.role}</span>

                  </div>

                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}