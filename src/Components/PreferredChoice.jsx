import { useNavigate } from "react-router-dom";
import styles from "../Styles/PreferredChoice.module.css";

import {
  Home,
  HandCoins,
  Building2,
  UserSearch,
} from "lucide-react";


export default function PreferredChoice() {

  const navigate = useNavigate();


  // =====================================================
  // OPEN CONTACT / TOUCH PAGE
  // =====================================================

  const handleCardClick = () => {
    navigate("/touch");
  };


  return (

    <section className={styles.wrapper}>

      {/* =================================================
          BACKGROUND VIDEO
      ================================================= */}

      <video
        autoPlay
        muted
        loop
        playsInline
        className={styles.videoBg}
      >
        <source
          src="/video.mp4"
          type="video/mp4"
        />
      </video>


      {/* =================================================
          OVERLAY
      ================================================= */}

      <div className={styles.overlay}></div>


      {/* =================================================
          CONTENT
      ================================================= */}

      <div className={styles.content}>

        <h2 className={styles.title}>
          It Makes Us The Preferred Choice
        </h2>


        <p className={styles.subtitle}>
          Whether you’re buying, selling or renting,
          we can help you move forward.
        </p>


        {/* =================================================
            CARDS
        ================================================= */}

        <div className={styles.cardContainer}>


          {/* =================================================
              BUY A PROPERTY
          ================================================= */}

          <div
            className={styles.card}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                e.key === " "
              ) {
                handleCardClick();
              }
            }}
          >

            <Home size={46} />

            <p>
              Buy a Property
            </p>

          </div>


          {/* =================================================
              SELL A PROPERTY
          ================================================= */}

          <div
            className={styles.card}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                e.key === " "
              ) {
                handleCardClick();
              }
            }}
          >

            <HandCoins size={46} />

            <p>
              Sell a Property
            </p>

          </div>


          {/* =================================================
              RENT A PROPERTY
          ================================================= */}

          <div
            className={styles.card}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                e.key === " "
              ) {
                handleCardClick();
              }
            }}
          >

            <Building2 size={46} />

            <p>
              Rent a Property
            </p>

          </div>


          {/* =================================================
              FIND TOP AGENTS
          ================================================= */}

          <div
            className={styles.card}
            onClick={handleCardClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" ||
                e.key === " "
              ) {
                handleCardClick();
              }
            }}
          >

            <UserSearch size={46} />

            <p>
              Find Top Agents
            </p>

          </div>


        </div>

      </div>

    </section>
  );
}