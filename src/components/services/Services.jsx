import React from "react";
import "./Services.css";
import { BiCheck } from "react-icons/bi";

function Services() {
  return (
    <section id="services">
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="container services__container">
        <article className="service">
          <div className="service__header">
            <h3>Web Development</h3>
          </div>

          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Website Design</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Front-End Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Back-End Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Full-Stack Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Custom Web Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>E-commerce Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>CMS Development</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Website Maintenance</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Website Optimization</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Website Security</p>
            </li>
          </ul>
        </article>

        <article className="service">
          <div className="service__header">
            <h3>IT Support</h3>
          </div>

          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Technical Support</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Help Desk Support</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Network Setup and Support</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Cloud Computing Services</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Data Backup and Recovery</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Cybersecurity</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Remote Support</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Mobile Device Management</p></li>
          </ul>
          <ul className="service__list">
            <li><BiCheck className="service__list__icon"/>
            <p>Hardware Repair and Maintenance</p></li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Services;
