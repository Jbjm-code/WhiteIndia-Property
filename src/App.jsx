import {
  Routes,
  Route,
  useParams,
  useLocation,
} from "react-router-dom";

import PrivacyPolicy from "./Components/PrivacyPolicy";
import Navbar from "./Components/Navbar";
import WhatsAppButton from "./Components/WhatsAppButton";
import Hero from "./Components/Hero";
import Footer from "./Components/Footer";
import Contact from "./Components/Contact";
import PropertySplitSection from "./Components/PropertySplitSection";
import Testimonials from "./Components/Testimonials";
import PropertyCTA from "./Components/PropertyCTA";
import PreferredChoice from "./Components/PreferredChoice";
import RecentProperties from "./Components/RecentProperties";
import Projects from "./Components/Projects";
import About from "./Components/About";
import Touch from "./Components/Touch";
import Services from "./Components/Services";
import WhyChoose from "./Components/WhyChoose";
import Properties from "./Components/Properties";
import PropertyDetails from "./Components/PropertyDetails";
import ScrollToTop from "./Components/ScrollToTop";


/* =========================================================
   LOCATION HERO IMAGES

   Same images used in Properties.jsx cards
========================================================= */

const locationImages = {
  hinjewadi: "/properties/p1.webp",
  tathawade: "/properties/p2.webp",
  punawale: "/properties/p3.webp",
  baner: "/properties/p4.webp",
  bavdhan: "/properties/p5.webp",
  wakad: "/properties/p6.webp",
  ravet: "/properties/p7.webp",
  mahalunge: "/properties/p8.webp",
  balewadi: "/properties/p9.webp",
};


/* =========================================================
   PROPERTY DETAILS PAGE

   Hero image will come from the location clicked
   on the Properties page.
========================================================= */

function PropertyDetailsPage() {

  const { id } = useParams();

  const heroImage =
    locationImages[id] || "/properties/p1.webp";


  return (
    <>
      <Hero
        page="propertyDetails"
        showButtons={false}
        customImage={heroImage}
      />

      <PropertyDetails />
    </>
  );
}


function App() {

  const location = useLocation();

  const isTouchPage =
    location.pathname === "/touch" ||
    location.pathname === "/contact";

  return (
    <>

      {/* =====================================================
          SCROLL TO TOP
      ===================================================== */}

      <ScrollToTop />


      {/* =====================================================
          GLOBAL NAVBAR
      ===================================================== */}

      <Navbar />


      {/* =====================================================
          ALL ROUTES
      ===================================================== */}

      <Routes>


        {/* ===================================================
            HOME PAGE
        =================================================== */}

        <Route
          path="/"
          element={
            <>
              <Hero />
 <RecentProperties />
             

              <PreferredChoice />

              <PropertySplitSection />

              <WhyChoose />

              <Contact />

              <PropertyCTA />

              <Testimonials />
            </>
          }
        />


        {/* ===================================================
            ABOUT PAGE
        =================================================== */}

        <Route
          path="/about"
          element={
            <>
              <Hero
                page="about"
                title="About Us"
                showButtons={false}
              />

              <About />
            </>
          }
        />

          

<Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>


        {/* ===================================================
            PROPERTIES PAGE
        =================================================== */}

        <Route
          path="/properties"
          element={
            <>
              <Hero
                page="properties"
                title="Properties"
                showButtons={false}
              />

              <Properties />
            </>
          }
        />


        {/* ===================================================
            PROJECTS PAGE
        =================================================== */}

        <Route
          path="/projects"
          element={
            <>
              <Hero
                page="projects"
                title="Our Projects"
                showButtons={false}
              />

              <Projects />
            </>
          }
        />


        {/* ===================================================
            SERVICES PAGE
        =================================================== */}

        <Route
          path="/services"
          element={
            <>
              <Hero
                page="services"
                title="Our Services"
                showButtons={false}
              />

              <Services />
            </>
          }
        />


        {/* ===================================================
            CONTACT / TOUCH PAGE
        =================================================== */}

      {/* ===================================================
    CONTACT / TOUCH PAGE
=================================================== */}

<Route
  path="/contact"
  element={<Touch />}
/>

<Route
  path="/touch"
  element={<Touch />}
/>


        {/* ===================================================
            PROPERTY DETAILS PAGE

            /property/hinjewadi
            /property/tathawade
            /property/punawale
            /property/baner
            /property/bavdhan
            /property/wakad
            /property/ravet
            /property/mahalunge
            /property/balewadi
        =================================================== */}

        <Route
          path="/property/:id"
          element={<PropertyDetailsPage />}
        />

      </Routes>


      {/* =====================================================
          GLOBAL FOOTER
      ===================================================== */}

     <Footer onlyBottomBar={isTouchPage} />

      {/* =====================================================
          WHATSAPP BUTTON
      ===================================================== */}

      <WhatsAppButton />

    </>
  );
}


export default App;