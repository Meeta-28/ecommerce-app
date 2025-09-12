import React from "react";
const Icon = ({ children }) => <div className="fc-ico">{children}</div>;

const FeatureBar = () => (
  <section className="container section">
    <div className="features">
      <div className="feature-card"><Icon>🚚</Icon><div><h4>Fast Delivery</h4><p>Assured delivery on top products</p></div></div>
      <div className="feature-card"><Icon>🔒</Icon><div><h4>Secure Payments</h4><p>PCI-compliant & encrypted</p></div></div>
      <div className="feature-card"><Icon>🔄</Icon><div><h4>Easy Returns</h4><p>Hassle-free 7-day returns</p></div></div>
      <div className="feature-card"><Icon>🧾</Icon><div><h4>EMI & Pay Later</h4><p>Flexible payment options</p></div></div>
      <div className="feature-card"><Icon>🎁</Icon><div><h4>Member Rewards</h4><p>Points on every purchase</p></div></div>
    </div>
  </section>
);
export default FeatureBar;
