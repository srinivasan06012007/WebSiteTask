import React from "react";
import "./Blogs.css";
function Blogs() {
  return (
    <section className="blogs-section">
      <div className="blogs-inner">
        <h1 className="blogs-title">Blogs</h1>
        <p className="blogs-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint recusandae
          maxime voluptate hic odio.
        </p>

        <div className="blogs-grid">
          <div className="blog-card">
            <p className="blog-date">Dec, 18, 2020</p>
            <h3 className="blog-heading">Some Heading For the Block</h3>
            <span className="blog-tag">Marketing</span>
          </div>

          <div className="blog-card">
            <p className="blog-date">Dec, 18, 2020</p>
            <h3 className="blog-heading">Some Heading For the Block</h3>
            <span className="blog-tag">Marketing</span>
          </div>

          <div className="blog-card">
            <p className="blog-date">Dec, 18, 2020</p>
            <h3 className="blog-heading">Some Heading For the Block</h3>
            <span className="blog-tag">Marketing</span>
          </div>

          <div className="blog-card">
            <p className="blog-date">Dec, 18, 2020</p>
            <h3 className="blog-heading">Some Heading For the Block</h3>
            <span className="blog-tag">Marketing</span>
          </div>

          <div className="blog-card">
            <p className="blog-date">Dec, 18, 2020</p>
            <h3 className="blog-heading">Some Heading For the Block</h3>
            <span className="blog-tag">Marketing</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blogs;