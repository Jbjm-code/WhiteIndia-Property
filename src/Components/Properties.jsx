import styles from "../Styles/Properties.module.css";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";

const locations = [
  {
    id: 1,
    title: "Hinjewadi",
    image: "/properties/p1.webp",
    desc: "A major IT hub with premium residential projects, world-class infrastructure, excellent connectivity, and modern lifestyle amenities."
  },
  {
    id: 2,
    title: "Tathawade",
    image: "/properties/p2.webp",
    desc: "Rapidly developing locality offering excellent schools, shopping destinations, hospitals, and seamless connectivity."
  },
  {
    id: 3,
    title: "Punawale",
    image:"/properties/p3.webp",
    desc: "Affordable luxury homes surrounded by green spaces with easy access to Hinjewadi IT Park and Mumbai-Pune Expressway."
  },
  {
    id: 4,
    title: "Baner",
    image: "/properties/p4.webp",
    desc: "One of Pune's premium residential destinations known for vibrant lifestyle, cafés, malls, and excellent connectivity."
  },
  {
    id: 5,
    title: "Bavdhan",
    image: "/properties/p5.webp",
    desc: "Scenic surroundings with peaceful living, premium apartments, and close proximity to Kothrud and Chandani Chowk."
  },
  {
    id: 6,
    title: "Wakad",
    image: "/properties/p6.webp",
    desc: "Fast-growing residential and commercial area offering metro connectivity, schools, hospitals, and shopping centers."
  },
  {
    id: 7,
    title: "Ravet",
    image: "/properties/p7.webp",
    desc: "Well-planned locality with excellent transportation, wide roads, modern infrastructure, and quality residential projects."
  },
  {
    id: 8,
    title: "Mahalunge",
    image: "/properties/p8.webp",
    desc: "Upcoming premium locality featuring modern townships, sports facilities, healthcare, and future-ready infrastructure."
  },
  {
    id: 9,
    title: "Balewadi",
    image: "/properties/p9.webp",
    desc: "Luxury residential destination surrounded by IT hubs, reputed schools, hospitals, shopping malls, and entertainment."
  }
];

export default function Properties() {
  return (
    <section className={styles.properties}>

      {/* Heading */}

      <div className={styles.heading}>

        <span className={styles.subTitle}>
          Premium Locations
        </span>

        <h2>
          Discover Perfect Places
          <br />
          To Call Home
        </h2>

        <p>
          Explore Pune's most desirable residential locations carefully
          selected for luxury living, investment opportunities and premium
          lifestyle.
        </p>

      </div>

      {/* Cards */}

      <div className={styles.grid}>

        {locations.map((item) => (

        <Link 
  to={`/property/${item.title.toLowerCase()}`} 
  className={styles.cardLink} 
  key={item.id} 
>
  <div className={styles.card}>
    

            {/* Image */}

            <div className={styles.imageWrapper}>

              <img
                src={item.image}
                alt={item.title}
                className={styles.image}
              />

              <div className={styles.overlay}></div>

            </div>

            {/* Floating Icon */}

            <div className={styles.iconCircle}>

              <FaBuilding />

            </div>

            {/* Content */}

            <div className={styles.content}>

              <div className={styles.location}>

                <FaMapMarkerAlt />

                <span> Pune, Maharashtra </span>

              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button className={styles.button}>

                Explore Properties

                <FaArrowRight />

              </button>

            </div>

          </div>
            

        </Link>

      ))}

      </div>
      

      {/* Bottom CTA */}

      <div className={styles.cta}>

        <div>

          <span>
            Need Help Finding the Right Property?
          </span>

          <h3>
            We're Here To Help You!
          </h3>

        </div>

      <Link to="/touch" className={styles.ctaButton}>
  Contact Us
  <FaArrowRight />
</Link>

      </div>

    </section>
  );
}
