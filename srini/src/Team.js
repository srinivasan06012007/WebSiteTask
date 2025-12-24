import React from "react";
import "./Team.css";

const teamMembers = [
  { name: "Name", designation: "Designation" },
  { name: "Name", designation: "Designation" },
  { name: "Name", designation: "Designation" },
  { name: "Name", designation: "Designation" },
  { name: "Name", designation: "Designation" },
  { name: "Name", designation: "Designation" },
];

const socialIcons = [
  { src: "/icons/facebook.png", alt: "FB" },
  { src: "/icons/linkedin.png", alt: "LIN" },
  { src: "/icons/instagram.png", alt: "Insta" },
  { src: "/icons/x.png", alt: "X" },
  { src: "/icons/youtube.png", alt: "YT" },
];

function Team(){
  return (
    <section className="team-section">
      <h2 className="team-title">Our Team</h2>
      <p className="team-description">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint recusandae
        maxime voluptate hic odio alias est tempora saepe vel quis eligendi
        minus asperiores, at deleniti vitae veritatis. Distinctio, minus
        cupiditate.
      </p>

      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div key={index} className="team-card">
            {console.log(index)}
            <h3 className="team-name">{member.name}</h3>
            <p className="team-designation">{member.designation}</p>
            <div className="social-icons">
              {socialIcons.map((icon, i) => (
                <a key={i} href="#" className="social-link">
                  <img src={icon.src} alt={icon.alt} className="icon-img" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
