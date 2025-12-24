import React from "react";
import "./Service.css";
 
function Services() {
  return (

    <section className="services-section">
      <div className="services-container">
        <h2 className="services-title">Our Services</h2>
        <p className="services-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi aperiam
          dolore esse sunt accusamus numquam ex? Aliquam aspernatur fuga commodi
          perferendis mollitia nemo vero quia necessitatibus, esse itaque
          voluptate assumenda!
        </p>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon design-icon">🖥</div>
            <h3 className="service-name">Design</h3>
            <p className="service-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut vitae
              repudiandae explicabo tempora omnis ipsam in laborum reprehenderit
              dolorem accusamus nobis magni sapiente maxime recusandae hic
              laudantium, quo inventore eaque!
            </p>
          </div>
          <div className="service-card">
            <div className="service-icon dev-icon">📱</div>
            <h3 className="service-name">Development</h3>
            <p className="service-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut vitae
              repudiandae explicabo tempora omnis ipsam in laborum reprehenderit
              dolorem accusamus nobis magni sapiente maxime recusandae hic
              laudantium, quo inventore eaque!
            </p>
          </div>

          <div className="service-card">
            <div className="service-icon marketing-icon">🏢</div>
            <h3 className="service-name">Digital Marketing</h3>
            <p className="service-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut vitae
              repudiandae explicabo tempora omnis ipsam in laborum reprehenderit
              dolorem accusamus nobis magni sapiente maxime recusandae hic
              laudantium, quo inventore eaque!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;