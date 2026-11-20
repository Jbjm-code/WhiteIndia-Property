import styles from "../Styles/PropertyDetails.module.css";

import {
  FaMapMarkerAlt,
  FaRupeeSign,
  FaBed,
  FaExpandArrowsAlt,
  FaBuilding,
  FaCalendarAlt,
  FaArrowRight,
  FaPhoneAlt,
} from "react-icons/fa";

import { useParams } from "react-router-dom";
import propertyData from "../data/propertyData";

export default function PropertyDetails() {

  /* =====================================================
     GET LOCATION FROM URL
     Example:
     /property/hinjewadi
     id = "hinjewadi"
  ===================================================== */

  const { id } = useParams();

  /* =====================================================
     GET PROPERTIES FOR SELECTED LOCATION
  ===================================================== */

  const properties = propertyData[id] || [];

  /* =====================================================
     FORMAT LOCATION NAME
     hinjewadi → Hinjewadi
  ===================================================== */

  const locationName = id
    ? id.charAt(0).toUpperCase() + id.slice(1)
    : "";

  return (

    <section className={styles.propertySection}>

      {/* =================================================
          HEADING
      ================================================= */}

      <div className={styles.heading}>

        <span className={styles.tag}>
          Premium Locality
        </span>

        <h2>
          Properties in {locationName}
        </h2>

        <p>
          Explore premium residential projects in{" "}
          {locationName}. Compare prices, amenities, floor
          plans and choose your dream home with complete
          project information.
        </p>

      </div>


      {/* =================================================
          PROPERTY CARDS
      ================================================= */}

      {properties.length === 0 ? (

        <h3>
          No Properties Found
        </h3>

      ) : (

        <div className={styles.propertyList}>

          {properties.map((item) => (

            <div
              className={styles.propertyCard}
              key={item.id}
            >

              {/* =================================================
                  LEFT IMAGE
              ================================================= */}

              <div className={styles.imageSection}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className={styles.rera}>
                  RERA Approved
                </div>

              </div>


              {/* =================================================
                  RIGHT CONTENT
              ================================================= */}

              <div className={styles.content}>

                {/* TOP */}

                <div className={styles.topRow}>

                  <div>

                    <span className={styles.developer}>
                      {item.developer}
                    </span>

                    <h3>
                      {item.name}
                    </h3>

                  </div>

                </div>


                {/* =================================================
                    PROPERTY INFORMATION
                ================================================= */}

                <div className={styles.infoGrid}>

                  <p>
                    <strong>
                      Developer:
                    </strong>{" "}
                    {item.developer}
                  </p>


                  <p>
                    <strong>
                      Unit Options:
                    </strong>{" "}
                    {item.unitOptions}
                  </p>


                  <p>
                    <strong>
                      Connectivity:
                    </strong>{" "}
                    {item.connectivity}
                  </p>


                  <p>
                    <strong>
                      Unit Price:
                    </strong>{" "}
                    {item.unitPrice}
                  </p>


                  <p>
                    <strong>
                      Unit Size:
                    </strong>{" "}
                    {item.unitSize}
                  </p>


                  <p>
                    <strong>
                      Possession Date:
                    </strong>{" "}
                    {item.possessionDate}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}