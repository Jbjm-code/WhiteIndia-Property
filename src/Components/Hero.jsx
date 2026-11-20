import styles from "../Styles/hero.module.css";


/* =========================================================
   HERO IMAGES

   Desktop / Laptop / Tablet / Mobile
   images are controlled through hero.module.css
========================================================= */

const heroImages = {

  home: "/hero.png",

  projects: "/project1.png",

  about: "/about.png",

  services: "/services.png",

  properties: "/about1.png",

  touch: "/hero6.webp",

};


/* =========================================================
   HERO CONTENT

   Each page has:
   1. Title
   2. Subtitle
========================================================= */

const heroContent = {

  home: {
    title: "DISCOVER LUXURY HOMES",
    subtitle:
      "Find premium properties designed for your lifestyle.",
  },

  about: {
    title: "BUILDING TRUST BEYOND PROPERTIES",
    subtitle:
      "Trusted real estate expertise built around your dreams.",
  },

  properties: {
    title: "FIND YOUR DREAM PROPERTIES",
    subtitle:
      "Explore verified homes and investment opportunities across Pune.",
  },

  projects: {
    title: "EXPLORE OUR PREMIUM PROJECTS",
    subtitle:
      "Discover thoughtfully selected residential and commercial projects.",
  },

  services: {
    title: "WHAT WE OFFER",
    subtitle:
      "Professional real estate solutions for every property need.",
  },

  touch: {
    title: "CONTACT US",
    subtitle:
      "Let's connect and find the right property for you.",
  },

};


/* =========================================================
   HERO COMPONENT
========================================================= */

export default function Hero({

  page = "home",

  showButtons = true,

  customImage = null,

}) {


  /* ========================================================
     GET IMAGE
  ======================================================== */

  const heroImage =
    customImage ||
    heroImages[page] ||
    heroImages.home;


  /* ========================================================
     GET CONTENT
  ======================================================== */

  const content =
    heroContent[page] ||
    heroContent.home;


  /* ========================================================
     HERO
  ======================================================== */

  return (

   <section

  data-hero

  className={`
    ${styles.heroWrapper}
    ${styles[`${page}Hero`] || ""}
  `}

  style={{
    backgroundImage: `url("${heroImage}")`,
  }}

>

      {/* =================================================
          HERO CONTENT
      ================================================= */}

      <div className={styles.heroContent}>

        {/* =================================================
            TITLE
        ================================================= */}

        <h1 className={styles.heroTitle}>
          {content.title}
        </h1>


        {/* =================================================
            SUBTITLE
        ================================================= */}

        <p className={styles.heroSubtitle}>
          {content.subtitle}
        </p>


        {/* =================================================
            BUTTONS
        ================================================= */}

        {showButtons && (

          <div className={styles.buttons}>

            <a
              href="/properties"
              className={styles.primaryBtn}
            >
              Properties
            </a>


            <a
              href="/touch"
              className={styles.secondaryBtn}
            >
              Contact
            </a>

          </div>

        )}

      </div>

    </section>

  );
}