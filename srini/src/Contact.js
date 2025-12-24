import React from "react";
import "./Contact.css";
function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-inner">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint recusandae
          maxime voluptate hic odio alias est tempora saepe vel quis eligendi minus
          asperiores, at deleniti vitae veritatis. Distinctio, minus cupiditate.
        </p>

        <form className="contact-form">
          <div className="input-group">
            <input type="text" placeholder="Enter Your Name" />
          </div>

          <div className="input-group">
            <input type="email" placeholder="Enter Your E-mail" />
          </div>

          <div className="input-group">
            <select>
              <option>Choose One</option>
              <option>Design</option>
              <option>Development</option>
              <option>Marketing</option>
            </select>
          </div>

          <div className="input-group">
            <textarea placeholder="Enter Your Message"></textarea>
          </div>

          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;