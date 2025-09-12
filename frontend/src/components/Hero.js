import React from "react";

const Hero = () => {
  return (
    <section className="hero container">
      <div className="slider">
        <div className="slides">
          <div className="slide">
            <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=2000&auto=format&fit=crop" alt="Sneaker Drop" />
            <div className="caption">
              <h1>Sneaker Drop</h1>
              <p>Newest colorways</p>
              <a href="#products" className="cta">See More</a>
            </div>
          </div>

          <div className="slide">
            <img src="https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Audio Festival" />
            <div className="caption">
              <h1>Audio Festival</h1>
              <p>Headphones & speakers</p>
              <a href="#products" className="cta">Grab Deals</a>
            </div>
          </div>

          <div className="slide">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2000&auto=format&fit=crop" alt="Flagship Phones" />
            <div className="caption">
              <h1>Flagship Phones</h1>
              <p>Power meets design</p>
              <a href="#products" className="cta">Shop Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
