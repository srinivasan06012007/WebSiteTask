import React from "react";
import "./Testimonials.css";
function Testimonials(){
  const testimonials = [
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab unde repellat eveniet perspiciatis voluptates vitae quibusdam impedit, sed dolor iure recusandae fuga, veniam vero maxime iusto, ipsam amet asperiores minus!",
      name: "Name",
      designation: "Designation, Company",
      rating: 5,
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2>Testimonials</h2>
        <p>What Our Clients Say</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="testimonial-icon">✉</div>
            <p className="testimonial-text">{item.text}</p>
            <h4 className="testimonial-name">{item.name}</h4>
            <p className="testimonial-designation">{item.designation}</p>
            <div className="testimonial-rating">
              {"⭐".repeat(item.rating)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;