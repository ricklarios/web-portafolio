import React from "react";
import { Link } from "react-router-dom";
import { HouseDoor } from "react-bootstrap-icons";

export default function BackHomeButton({ label = "Back to Home", to = "/" }) {
  return (
    <div className="d-flex justify-content-center mb-5">
      <Link
        to={to}
        className="back-home-btn d-flex align-items-center gap-2 px-4 py-2 text-white text-decoration-none"
      >
        <HouseDoor className="icon" />
        <span>{label}</span>
      </Link>

      <style jsx>{`
        .back-home-btn {
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          border-radius: 50px;
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .back-home-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
          background: linear-gradient(135deg, #2575fc, #6a11cb);
        }

        .back-home-btn .icon {
          transition: transform 0.3s ease;
        }

        .back-home-btn:hover .icon {
          transform: rotate(-15deg);
        }
      `}</style>
    </div>
  );
}
