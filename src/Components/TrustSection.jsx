import styles from "../Styles/TrustSection.module.css";

const agencies = [
  {
    name: "Alphahouse",
    address: "172 Smithtown Rd, Hackettstown, NJ",
    logo: "/agencies/a1.webp",
  },
  {
    name: "Teta Estate",
    address: "County Rte 602, Clifton, NJ, USA",
    logo: "/agencies/a2.webp",
  },
  {
    name: "Startup Haus",
    address: "New Philadelphia, OH, 44663",
    logo: "/agencies/a3.webp",
  },
];

export default function TrustedAgencies() {
  return (
    <section className={styles.wrapper}>

      <h2 className={styles.title}>Trusted Agencies</h2>

      <div className={styles.grid}>

        {agencies.map((agency, index) => (
          <div key={index} className={styles.card}>

            <div className={styles.logoBox}>
              <img src={agency.logo} alt={agency.name} />
            </div>

            <p className={styles.address}>
              {agency.address}
            </p>

            <h3 className={styles.name}>
              {agency.name}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}