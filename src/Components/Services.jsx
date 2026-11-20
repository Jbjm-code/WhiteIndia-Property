import styles from "../Styles/Services.module.css";

export default function Services() {
  const services = [
    {
      title: "Sell Property",
      image: "/services/service1.webp",
      button: "View More",

      desc: "We are here to sell your valuable property quickly and safely.",

      points: [
        "Deal within 20–25 days",
        "Verified client base & bank loans",
        "Legal documentation & transparency",
        "Smooth process with builder/society",
      ],
    },

    {
      title: "Buy Property",
      image: "/services/service2.webp",
      button: "Explore Properties",

      desc: "We help you buy property at the best price with full support.",

      points: [
        "Reasonable price",
        "Deal within 15–20 days",
        "Verified client base & bank loans",
        "Legal documentation & transparency",
        "Smooth process with builder/society",
      ],
    },

    {
      title: "Property Management",
      image: "/services/service3.webp",
      button: "Know More",

      desc: "We manage your property after possession with ease.",

      points: [
        "From possession to resale",
        "Verified customer base",
        "Hassle-free experience",
        "Trusted property managers",
      ],
    },

    {
      title: "Legal Services",
      image: "/services/service4.webp",
      button: "Legal Support",

      desc: "Expert legal consultation to make your deals safe.",

      points: [
        "Verify property & customer details",
        "Document verification, search reports",
        "CA consultation for taxation",
        "All legal documentation handled",
      ],
    },

    {
      title: "Ready to Move (Top Resale Properties)",
      image: "/services/service5.webp",
      button: "View Projects",

      desc: "",

      points: [
        "Life Republic Township",
        "Blue Ridge",
        "Godrej River Hill",
        "Shapoorji Pallonji Joyville",
      ],
    },

    {
      title: "Hot New Projects",
      image: "/services/service6.webp",
      button: "Explore Projects",

      desc: "",

      points: [
        "Life Republic Township",
        "Pride Purple Park Connect",
        "Godrej Woodsville",
        "Megapolis",
      ],
    },
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        {/* Heading */}

        <div className={styles.heading}>
          <h2>Our Services</h2>

          <p>
            Guided by strong leadership, we ensure excellence in corporate
            governance and deliver seamless, transparent service across every
            property transaction.
          </p>
        </div>

        {/* Cards */}

        <div className={styles.serviceGrid}>
          {services.map((item, index) => (
            <div className={styles.card} key={index}>
              {/* Header */}

              <div className={styles.cardHeader}>
                <h3>{item.title}</h3>
              </div>

              {/* Image */}

              <div className={styles.imageBox}>
                <img src={item.image} alt={item.title} />
              </div>

              {/* Body */}

              <div className={styles.cardBody}>
                {item.desc && (
                  <p className={styles.description}>{item.desc}</p>
                )}

                <ul>
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}