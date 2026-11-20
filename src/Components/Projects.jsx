import styles from "../Styles/RecentProperties.module.css";
import { properties } from "../data/ProjectsData";

export default function Projects() {
  return (
    <section className={styles.wrapper}>

      <div className={styles.container}>

        {/* Heading */}
        <div className={styles.headingSection}>
          <h1 className={styles.heading}>Our Projects</h1>
          <p className={styles.subHeading}>
            Explore our premium residential projects located across Pune's
            fastest-growing locations. Find your perfect home with trusted
            developers.
          </p>
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {properties.map((item, index) => (
            <div className={styles.card} key={index}>

              {/* Image */}
              <div className={styles.imageBox}>
                <img src={item.image} alt={item.title} />

                <div className={styles.priceTag}>
                  <span>{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className={styles.content}>

                <h2 className={styles.title}>
                  {item.title}
                </h2>

                <div className={styles.row}>
                  <p>
                    <strong>Developer:</strong>{" "}
                    {item.developer}
                  </p>
                </div>

                <div className={styles.row}>
                  <p>
                    <strong>Connectivity:</strong>{" "}
                    {item.connectivity}
                  </p>
                </div>

                <div className={styles.row}>
                  <p>
                    <strong>UNIT Options:</strong>{" "}
                    {item.unit}
                  </p>
                </div>

                <div className={styles.row}>
                  <p>
                    <strong>Price Range:</strong>{" "}
                    {item.price}
                  </p>
                </div>

               

              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
