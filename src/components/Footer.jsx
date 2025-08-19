import React from "react";
import "../styles/components/footer.css"; // Make sure to create a corresponding CSS file for styling
import texts from "../utils/data";
const Footer = ({ scrollToSection, refs }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <ul className="footer-links">
          <li>
            <button
              style={{
                background: "none",
                border: "none",
                color: "inherit",
                padding: 0,
                font: "inherit",
                cursor: "pointer",
              }}
              onClick={() => scrollToSection(refs.aboutRef)}
            >
              About
            </button>
          </li>
          <li>
            <button
              style={{
                background: "none",
                border: "none",
                color: "inherit",
                padding: 0,
                font: "inherit",
                cursor: "pointer",
              }}
              onClick={() => scrollToSection(refs.contactRef)}
            >
              Contact
            </button>
          </li>
          <li>
            <a href="/privacy">Privacy Policy</a>
          </li>
        </ul>
        <p>&copy; {texts.footer.copyrigth}</p>
      </div>
    </footer>
  );
};

export default Footer;
