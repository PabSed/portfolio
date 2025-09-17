import React from "react";
import "./Header.css";
import Buttons from "./Buttons"
import Socials from "./Socials";
// import ME from "../../media_files/me.jpg"

function Header() {
  return (
    <header>
      <div className="container header__container">
        <h5>Hello I'm</h5>

        <h1>Paballo Henchard Sediro</h1>

        <h5 className="text-light">Computer Systems Engineer</h5>

        <Buttons />

        <Socials />

        <div className="me">
          {/* <img src={ME} alt="me" /> */}
        </div>

        <a href="#contact" className="scroll__down">Scroll Down</a>
      </div>
    </header>
  );
}

export default Header;
