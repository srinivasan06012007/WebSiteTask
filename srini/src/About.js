import React from "react";
import "./About.css";
function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-column">
          <h2 className="about-heading">Agency</h2>
          <p className="about-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
            cusantium possimus, sunt dolore commodi deserunt suscipit
            consectetur error numquam quae provident debitis, raesentium maiores
            harum tempora expedita dolorem dicta! Nulla.
          </p>
        </div>
        <div className="about-column">
          <h2 className="about-heading">Address</h2>
          <p className="about-info">Address Line 1</p>
          <p className="about-info">Address Line 2</p>
          <p className="about-info">Address Line 3</p>
          <p className="about-info">Pincode-000000</p>
        </div>

        <div className="about-column">
          <h2 className="about-heading">Inqueries</h2>
          <p className="about-info">000-0000-000</p>
          <p className="about-info">contact@gmail.com</p>
          <p className="about-info">Address Line 3</p>
          <p className="about-info">Pincode-000000</p>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <i className="fab fa-facebook-f"><img src="/icons/facebook.png" alt="FB"></img></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fab fa-instagram"><img src="/icons/instagram.png" alt="Insta"></img></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"><img src="/icons/linkedin.png" alt="LI"></img></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fab fa-twitter"><img src="/icons/x.png" alt="X"></img></i>
            </a>
            <a href="#" aria-label="YouTube">
              <i className="fab fa-youtube"><img src="/icons/youtube.png" alt="YT"></img></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;