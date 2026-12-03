import React from 'react';
import { Link } from 'react-router-dom';
import './car_card.css';

/**
 * Renders an individual car card with a link to its detailed page.
 * @param {Object} props - The component props including id, brand, model, price, and image.
 * @returns {JSX.Element} The car card component.
 */
const CarCard = ({ id, brand, model, price, image }) => {
  const content = (
    <div className="car-card">
      <img src={image} alt={`${brand} ${model}`} className="car-image" />
      <h3>{brand} {model}</h3>
      <p className="price">${price}</p>
      <Link to={`/item/${id}`}>
        <button className="details-btn">Read more</button>
      </Link>
    </div>
  );

  return content;
};

export default CarCard;