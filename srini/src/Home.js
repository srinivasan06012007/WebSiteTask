import React from "react";
import "./Home.css";
function Home(){
    return(
        <div className="Home-contain">
            <nav className="Navbar">
                <div className="Logo">Agency</div>
                <ul className="Nav-Link">
                    <li><a href="#" className="Home-Nav">Home</a></li>
                    <li><a href="#" className="About-Nav">About</a></li>
                    <li><a href="#" className="Services-Nav">Services</a></li>
                    <li><a href="#" className="Protfolio">Potfolio</a></li>
                    <li><a href="#" className="Contact-Nav">Contact</a></li>
                </ul>
                <button className="Quote-Button">Get a Quote</button>
            </nav>
            <section className="Content-Page">
                <div className="Content">
                    <h1>
                        World <br/>
                        Class<br/>
                        Design<br/>
                        For Your<br/>
                        Products.
                    </h1>
                    <p>Lets Bring Life To your Brand.</p>
                    <div className="Content-Button">
                        <button className="Services-Button">Services</button>
                        <button className="Contact-Button">Contact Us</button>
                    </div>
                </div>
            </section>
            <div className="Scroll-Down">Scroll Down</div>
        </div>

    );
}
export default Home;
