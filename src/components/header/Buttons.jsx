import React from "react";
import CV from "../../media_files/cv.pdf";

function Buttons() {
  return (
    <div className="buttons">
      <a href={CV} download className="btn">
        Download CV
      </a>
      <a href="#contact" className="btn btn-primary" >
        Contact Us
      </a>
    </div>
  );
}

export default Buttons;
