
import { useState } from "react";
import {
  BriefcaseBusiness,
  Menu,
  X,
} from "lucide-react";

import styles from "./Navbar.module.scss";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Brand logo */}
        <a
          href="/"
          className={styles.logo}
          aria-label="Pehla Kadam home"
          onClick={closeMenu}
        >
          <span className={styles.logoIcon}>
            <BriefcaseBusiness size={21} aria-hidden="true" />
          </span>

          <span>
            Pehla <span className={styles.accent}>Kadam</span>
          </span>
        </a>

        {/* Navigation links */}
        <nav
          id="main-navigation"
          className={`${styles.navLinks} ${
            menuOpen ? styles.active : ""
          }`}
          aria-label="Main navigation"
        >
          <a href="#jobs" onClick={closeMenu}>
            Find Jobs
          </a>

          <a href="#about" onClick={closeMenu}>
            About Us
          </a>
        </nav>

        {/* Desktop explore button */}
        <a
          href="#jobs"
          className={styles.exploreButton}
          onClick={closeMenu}
        >
          Explore Jobs
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
