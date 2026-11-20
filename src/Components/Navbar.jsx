import { useState, useEffect } from "react";
import styles from "../Styles/navbar.module.css";

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* =====================================================
     NAVBAR SCROLL STATE
  ===================================================== */

  const [showNavbar, setShowNavbar] = useState(true);
const [isScrolled, setIsScrolled] = useState(false);

  /* =====================================================
     MENU ITEMS
  ===================================================== */

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Properties", path: "/properties" },
    { name: "Projects", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];


  /* =====================================================
     CURRENT ACTIVE PAGE
  ===================================================== */

  const currentPath =
    window.location.pathname.replace(/\/$/, "") || "/";

  const isActive = (path) => {
    const normalizedPath =
      path.replace(/\/$/, "") || "/";

    return currentPath === normalizedPath;
  };


  /* =====================================================
     SHOW / HIDE NAVBAR ON SCROLL
     
     TOP:
     Transparent + Visible

     SCROLL DOWN:
     Hide

     SCROLL UP:
     Show + White Background
  ===================================================== */

useEffect(() => {
  const handleScroll = () => {

    const currentPath =
      window.location.pathname.replace(/\/$/, "") || "/";

    /* =====================================================
       CONTACT / TOUCH PAGE

       Contact page has no Hero component.
       So after small scroll, make navbar white.
    ===================================================== */

 const isTouchPage =
  currentPath === "/contact" ||
  currentPath === "/touch";

const isPrivacyPage =
  currentPath === "/privacy-policy";

if (isTouchPage || isPrivacyPage) {

  if (window.scrollY > 25 || isPrivacyPage) {
    setIsScrolled(true);
  } else {
    setIsScrolled(false);
  }

  return;
}


    /* =====================================================
       ALL OTHER PAGES

       Keep existing Hero-based navbar behavior.
    ===================================================== */

    const heroSection =
      document.querySelector("[data-hero]");

    if (!heroSection) {
      setIsScrolled(false);
      return;
    }

    const heroBottom =
      heroSection.getBoundingClientRect().bottom;

    if (heroBottom <= 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };


  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  handleScroll();


  return () => {
    window.removeEventListener("scroll", handleScroll);
  };

}, []);

  /* =====================================================
     CLOSE SIDEBAR WHEN SCREEN BECOMES DESKTOP
  ===================================================== */

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth >= 1025) {
        setIsSidebarOpen(false);
      }

    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };

  }, []);


  /* =====================================================
     PREVENT BACKGROUND SCROLLING WHEN SIDEBAR OPEN
  ===================================================== */

  useEffect(() => {

    if (
      isSidebarOpen &&
      window.innerWidth < 1025
    ) {

      document.body.style.overflow = "hidden";

    } else {

      document.body.style.overflow = "";

    }


    return () => {
      document.body.style.overflow = "";
    };

  }, [isSidebarOpen]);


  /* =====================================================
     NAVIGATION
  ===================================================== */

  const handleNavigation = (path) => {

    setIsSidebarOpen(false);

    window.location.href = path;

  };


  /* =====================================================
     NAVBAR CLASS
  ===================================================== */

 const navbarClass = `
  ${styles.navbar}
  ${isScrolled ? styles.navbarScrolled : ""}
`;


  return (
    <>
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className={navbarClass}>

        <div className={styles.navbarInner}>

          {/* =================================================
              LOGO
          ================================================= */}

          <div
            className={styles.logoWrapper}
            onClick={() => handleNavigation("/")}
          >

            <img
              src="/logo.png"
              alt="WhiteIndia Property"
              className={styles.logo}
            />

          </div>


          {/* =================================================
              DESKTOP MENU
          ================================================= */}

          <nav className={styles.desktopMenu}>

            {menuItems.map((item) => (

              <button
                key={item.name}
                type="button"

                className={`
                  ${styles.desktopMenuItem}
                  ${
                    isActive(item.path)
                      ? styles.active
                      : ""
                  }
                `}

                onClick={() =>
                  handleNavigation(item.path)
                }
              >

                {item.name}

              </button>

            ))}

          </nav>


          {/* =================================================
              RIGHT SIDE ACTION BUTTONS
          ================================================= */}

          <div className={styles.desktopActions}>

            {/* CALL US */}

            <a
              href="tel:+919421792651"
              className={styles.callButton}
            >

              <span className={styles.phoneCircle}>

                <svg
                  viewBox="0 0 24 24"
                  className={styles.phoneIcon}
                >

                  <path
                    d="M6.62 10.79a15.46 15.46 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C11.72 21 3 12.28 3 2.99A1 1 0 014 2h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z"
                  />

                </svg>

              </span>


              <span className={styles.callText}>
                Call us: +91 94217 92651
              </span>

            </a>


           

          </div>


          {/* =================================================
              MOBILE / TABLET HAMBURGER
          ================================================= */}

          <button
            type="button"
            className={styles.hamburger}
            onClick={() =>
              setIsSidebarOpen(true)
            }
            aria-label="Open menu"
            aria-expanded={isSidebarOpen}
          >

            <span></span>
            <span></span>
            <span></span>

          </button>

        </div>

      </header>


      {/* =====================================================
          MOBILE / TABLET SIDEBAR
      ===================================================== */}

      {isSidebarOpen && (
        <>

          {/* OVERLAY */}

          <div
            className={styles.sidebarOverlay}
            onClick={() =>
              setIsSidebarOpen(false)
            }
          />


          {/* SIDEBAR */}

          <aside className={styles.sidebar}>

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className={styles.closeButton}
              onClick={() =>
                setIsSidebarOpen(false)
              }
              aria-label="Close menu"
            >

              <span></span>
              <span></span>

            </button>


            {/* SIDEBAR MENU */}

            <nav className={styles.sidebarMenu}>

              {menuItems.map((item) => (

                <button
                  key={item.name}
                  type="button"

                  className={`
                    ${styles.sidebarMenuItem}
                    ${
                      isActive(item.path)
                        ? styles.sidebarActive
                        : ""
                    }
                  `}

                  onClick={() =>
                    handleNavigation(item.path)
                  }
                >

                  {item.name}

                </button>

              ))}

            </nav>


            {/* SIDEBAR ACTIONS */}

            <div className={styles.sidebarActions}>

              {/* CALL */}

              <a
                href="tel:+919421792651"
                className={styles.sidebarCallButton}
              >

                <span
                  className={styles.sidebarPhoneCircle}
                >

                  <svg
                    viewBox="0 0 24 24"
                    className={styles.sidebarPhoneIcon}
                  >

                    <path
                      d="M6.62 10.79a15.46 15.46 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C11.72 21 3 12.28 3 2.99A1 1 0 014 2h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z"
                    />

                  </svg>

                </span>


                <span
                  className={styles.sidebarCallText}
                >
                  Call us: +91 94217 92651
                </span>

              </a>



            </div>

          </aside>

        </>
      )}

    </>
  );
}