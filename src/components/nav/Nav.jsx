import React from "react";
import "./Nav.css";
import { AiOutlineHome } from "react-icons/ai";
import { AiOutlineUser } from "react-icons/ai";
import { AiOutlineBook } from "react-icons/ai";
import { RiServiceLine } from "react-icons/ri";
import { AiOutlineMessage } from "react-icons/ai";
import { useState } from "react";

function Nav() {
  const [activeMen, setActiveMen] = useState("#");
  return (
    <nav>
      <a href="#" onClick={() => setActiveMen("#")} className={activeMen === "#" ? "active" : ""}>
        <AiOutlineHome />
      </a>
      <a href="#about" onClick={() => setActiveMen("#about")} className={activeMen === "#about" ? "active" : ""}>
        <AiOutlineUser />
      </a>
      <a href="#experience" onClick={() => setActiveMen("#experience")} className={activeMen === "#experience" ? "active" : ""}>
        <AiOutlineBook />
      </a>
      <a href="#services" onClick={() => setActiveMen("#services")} className={activeMen === "#services" ? "active" : ""}>
        <RiServiceLine />
      </a>
      <a href="#contact" onClick={() => setActiveMen("#contact")} className={activeMen === "#contact" ? "active" : ""}>
        <AiOutlineMessage />
      </a>
    </nav>
  );
}

export default Nav;
