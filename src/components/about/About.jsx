import React from "react";
import "./About.css";
import { FiAward } from "react-icons/fi";
import { AiOutlineUser } from "react-icons/ai";
import { AiOutlineFolder } from "react-icons/ai";
import ME from "../../media_files/me.jpg"

function About() {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me</h2>
      <div className="container about__container">
        {/* About Image */}
        <div className="about__me">
          <div className="about__me__img"><img src={ME} alt="me" /></div>
        </div>

        {/* About me Content */}
        <div className="about__me__content">
          <div className="about__cards">
            <article className="about__card">
              <FiAward className="about__card__icon" />
              <h5>Experience</h5>
              <small>{new Date().getFullYear() - 2017}+ Years Working</small>
            </article>

            <article className="about__card">
              <AiOutlineUser className="about__card__icon" />
              <h5>Clients</h5>
              <small>20+ Nationwide</small>
            </article>

            <article className="about__card">
              <AiOutlineFolder className="about__card__icon" />
              <h5>Projects</h5>
              <small>30+ Completed</small>
            </article>
          </div>

           {/* Paragraph */}
           <p>
              As an experienced IT specialist with a diverse background in
              various IT departments, I have developed a comprehensive
              understanding of the technology industry. With expertise in areas
              such as software development, network administration, and database
              management, I possess a wide range of technical skills that enable
              me to solve complex problems and implement innovative solutions.
              <br></br>
              <br></br>My experience working in different IT departments has
              provided me with a unique perspective on the challenges faced by
              organizations of all sizes. From startups to large corporations, I
              have gained valuable insights into how technology can be used to
              streamline operations, enhance productivity, and drive business
              growth.<br></br>
              <br></br>Whether working independently or as part of a team, I
              pride myself on my ability to communicate effectively with
              stakeholders at all levels. I am passionate about leveraging my
              technical knowledge to help organizations achieve their goals, and
              I am always looking for new ways to apply emerging technologies to
              solve business challenges.
            </p>

            {/* Contact Button */}
            <a href="#contact" className="btn btn-primary">
              Let's Talk
            </a>
        </div>
      </div>
    </section>
  );
}

export default About;
