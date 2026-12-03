import React from 'react';
import { Link } from 'react-router-dom';
import './hero.css';

/**
 * Renders the hero section of the landing page.
 * @returns {JSX.Element} The hero component.
 */
const Hero = () => {
  const content = (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Dream Car</h1>
        <p>The best deals on sports, family, and classic cars</p>
        <Link to="/catalog">
          <button className="hero-btn">View Catalog</button>
        </Link>
      </div>
    </section>
  );

  return content;
};

export default Hero;