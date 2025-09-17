import React, { useState } from 'react'
import './Contacts.css'
import { AiOutlineMail } from 'react-icons/ai'
import { AiOutlinePhone } from 'react-icons/ai'
import { AiOutlineWhatsApp } from 'react-icons/ai'
import emailjs from 'emailjs-com'

function Contacts() {
  const [mssgStatus, setMssgStatus] = useState("");
  const [mssg, setMssg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [form__message, setForm__message] = useState("");
  const emailvalidation = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;


  const frmSbmit = (e) => {

    e.preventDefault();
    if(name.length < 1 || email.length < 1 || form__message.length < 1){
      setMssgStatus("errr");
      setMssg("All fields are compulsory");
      setTimeout(() => {
        setMssgStatus("");
        setMssg("");
      }, 5000);
    }else if(!emailvalidation.test(email)){
      setMssgStatus("errr");
      setMssg("Please enter a valid email address");
      setTimeout(() => {
        setMssgStatus("");
        setMssg("");
      }, 5000);

    }else{
      emailjs.sendForm("service_apqkwmb", "template_kihlkah", e.target, "1gJPzpivKm9WpLC5T")
        .then((res) => {
          setMssgStatus("sccss");
          setMssg("Email Sent Successfully.");
          setTimeout(() => {
            setMssgStatus("");
            setMssg("");
            setEmail("");
            setName("");
            setForm__message("");
          }, 5000);
        })
        .catch((err) => {
          setMssgStatus("errr");
          setMssg("Email sending failed, please try again.");
          setTimeout(() => {
            setMssgStatus("");
            setMssg("");
          }, 5000);
        });
    }
  };
  return (
    <section id="contact">
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className={mssgStatus !== "" && mssgStatus !== "sccss" ? "errr" : "sccss"}>{mssg}</div>

      <div className="container contact__container">
        {/* Direct email form */}
        <form className="direct__contact" onSubmit={frmSbmit}>
          <input type="text" className="name" name="name" placeholder="Fullname" value={name}  onChange={(e) => setName(e.target.value)}/>
          <input type="text" className = "email" name="email" value={email} placeholder="Email Address" onChange={(e) => setEmail(e.target.value)}/>
          <textarea className="form__message" cols="30" name="form__message" value={form__message} placeholder="Your Message" onChange={(e) => setForm__message(e.target.value)}></textarea>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
        <div className="contact_options">
          <article className="contact__option">
            <AiOutlineMail />
            <h4>Email</h4>
            <a href="mailto:p.sediro@gmail.com">Send an Email</a>
          </article>
          <article className="contact__option">
            <AiOutlinePhone />
            <h4>Call</h4>
            <a href="tel:0818552670">Call Me</a>
          </article>
          <article className="contact__option">
            <AiOutlineWhatsApp />
            <h4>WhatsApp</h4>
            <a href="https://wa.me/+27818552670" rel="noreferrer" target="_blank">Send a Text</a>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Contacts