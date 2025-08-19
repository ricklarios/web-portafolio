import React from "react";
import airbossBg from "../../assets/images/airboss-bg.png";
import videoFile from "../../assets/videos/demo-airboss.m4v";
import hackaboss from "../../assets/images/hackaboss.png";
import texts from "../../utils/data";

const Airboss = () => {
  const handleClick = () => {
    window.open(videoFile, "_blank");
  };
  return (
    <div
      className="main-container m-o p-0 d-flex flex-column justify-content-start"
      style={{
        backgroundImage: `url(${airbossBg})`,
      }}
      onClick={handleClick}
    >
      <div className="mediaset-project"></div>
      <span className="content-container">
        <div>
          <div className="title text-center">
            {texts.projects.airboss.title}
          </div>
          <div className="description">
            {texts.projects.airboss.description}
          </div>
        </div>
        <div className="d-flex flex-column mb-3 justify-content-between align-items-start gap-2 w-100">
          <div className="stack-title ">STACK:</div>
          <div className="stack-description ">
            {texts.projects.airboss.stack}
          </div>
          <div className="overflow-hidden align-self-center d-flex flex-row align-items-center gap-3">
            <img
              src={hackaboss}
              alt="Hack a Boss logo"
              className="employer-logo w-25"
            ></img>
            <p className="employer-title m-0 p-0">Student</p>
          </div>
        </div>
      </span>
    </div>
  );
};

export default Airboss;
