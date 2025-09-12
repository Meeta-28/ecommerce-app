import React from "react";

const Testimonials = () => (
  <section id="testimonials" className="container testimonials">
    <div className="section-head"><h2>What shoppers say</h2></div>
    <div className="t-row">
      <article className="t-card">
        <div className="t-head">
          <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" alt="Ananya" />
          <div><strong>Ananya Gupta</strong><span>Fashion Creator</span></div>
        </div>
        <p>“Incredibly smooth experience. The UI feels premium and checkout was effortless.”</p>
      </article>
      <article className="t-card">
        <div className="t-head">
          <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop" alt="Rahul" />
          <div><strong>Rahul Mehta</strong><span>Product Manager</span></div>
        </div>
        <p>“Love the fast filters and clean cards. This is how shopping should feel.”</p>
      </article>
      <article className="t-card">
        <div className="t-head">
          <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop" alt="Sara" />
          <div><strong>Sara Khan</strong><span>Photographer</span></div>
        </div>
        <p>“Beautiful visuals and subtle motion. Found what I wanted in seconds.”</p>
      </article>
    </div>
  </section>
);
export default Testimonials;
