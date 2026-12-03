import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CarsContext } from '../../App';
import './item_page.css';

/**
 * Renders the detailed view of a specific car based on URL parameters.
 * @returns {JSX.Element} The item detail page component.
 */
const ItemPage = () => {
  const { id } = useParams();
  const { cars } = useContext(CarsContext);
  
  const car = cars.find((c) => c.id === parseInt(id, 10));

  let content = null;

  if (!car) {
    content = (
      <div className="item-page error">
        <h2>Car not found</h2>
        <Link to="/catalog">Back to Catalog</Link>
      </div>
    );
  } else {
    content = (
      <div className="item-page">
        <img src={car.image} alt={`${car.brand} ${car.model}`} className="item-image" />
        <h2>{car.brand} {car.model}</h2>
        <p><strong>Type:</strong> {car.type}</p>
        <p><strong>Color:</strong> {car.color}</p>
        <p className="price"><strong>Price:</strong> ${car.price}</p>
        <Link to="/catalog">
          <button className="back-btn">Back to Catalog</button>
        </Link>
      </div>
    );
  }

  return content;
};

export default ItemPage;
