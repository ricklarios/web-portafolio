import React from "react";
import "../styles/components/footer.css"; // Make sure to create a corresponding CSS file for styling
import texts from "../utils/data";
const Footer = ({ scrollToSection, refs }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <ul className="footer-links">
          <li>
            <button onClick={() => scrollToSection(refs.aboutRef)}>
              About
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection(refs.contactRef)}>
              Contact
            </button>
          </li>
          <li>
            <button onClick={() => (window.location.href = "/privacyPolicy")}>
              Privacy Policy
            </button>
          </li>
          <li>
            <button onClick={() => (window.location.href = "/legalNotice")}>
              Legal Notice
            </button>
          </li>
        </ul>
        <p>&copy; {texts.footer.copyrigth}</p>
      </div>
    </footer>
  );
};

export default Footer;
