import styles from "../Styles/RecentProperties.module.css";
import { useNavigate } from "react-router-dom";
const properties = [
  {
    title: "Kolte Patil iTowers Exente",
    developer: "Kolte Patil Developers",
    connectivity:
      "Located in Hinjewadi, close to IT hubs and the Mumbai-Pune Expressway.",
    unit: "2, 3 BHK",
    price: "₹70-90 Lakh",
    image: "/projects/p1.webp",
  },
  {
    title: "Kunal Iconia",
    developer: "Kunal Group",
    connectivity:
      "Situated in Balewadi, well-connected to the Pune-Mumbai Highway and Hinjewadi.",
    unit: "2, 3 BHK",
    price: "₹75-95 Lakh",
    image: "/projects/p2.webp",
  },
  {
    title: "Pride Purple Park",
    developer: "Pride Group",
    connectivity:
      "Located in Wakad, close to major IT parks and the Pune-Bangalore Highway.",
    unit: "1, 2, 3 BHK",
    price: "₹40-70 Lakh",
    image: "/projects/p3.webp",
  },
];

export default function RecentProperties() {
    const navigate = useNavigate();
  return (
    <section className={styles.wrapper}>

      <h2 className={styles.heading}>
        Top Projects 
      </h2>

      <div className={styles.grid}>

        {properties.map((item, index) => (
          <div key={index} className={styles.card}>

            {/* IMAGE */}
            <div className={styles.imageBox}>

              <img src={item.image} alt={item.title} />

              <div className={styles.priceTag}>
                <h3>{item.price}</h3>
                <span>{item.sqm}</span>
              </div>

            </div>


            {/* CONTENT */}

           <div className={styles.content}>

  <h3 className={styles.title}>{item.title}</h3>

  <div className={styles.row}>
    <p>
      <strong>Developer:</strong> {item.developer}
    </p>
  </div>

  <div className={styles.row}>
    <p>
      <strong>Connectivity:</strong> {item.connectivity}
    </p>
  </div>

  <div className={styles.row}>
    <p>
      <strong>UNIT Options:</strong> {item.unit}
    </p>
  </div>

  <div className={styles.row}>
    <p>
      <strong>Price Range:</strong> {item.price}
    </p>
  </div>

</div>

          </div>
        ))}

      </div>
            <div className={styles.viewAllContainer}>
        <button
          className={styles.viewAllBtn}
          onClick={() => navigate("/projects")}
        >
          View All Projects
        </button>
      </div>

    </section>
  );
}