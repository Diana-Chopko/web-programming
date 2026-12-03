import React, { useContext, useState } from 'react';
import CarCard from '../car_card/car_card';
import { CarsContext } from '../../App';
import './featured_cars.css';

/**
 * Renders a grid of top models and handles the view more functionality for items.
 * @returns {JSX.Element} The featured cars component.
 */
const FeaturedCars = () => {
  const { cars } = useContext(CarsContext);
  const [visibleCount, setVisibleCount] = useState(3);

  const handleViewMore = () => {
    setVisibleCount(visibleCount + 3);
  };

  const content = (
    <section className="featured-cars">
      <h2>Top models</h2>
      <div className="car-grid">
        {cars.slice(0, visibleCount).map(car => (
          <CarCard 
            key={car.id} 
            id={car.id}
            brand={car.brand} 
            model={car.model} 
            price={car.price} 
            image={car.image} 
          />
        ))}
      </div>
      
      {visibleCount < cars.length && (
        <button className="view-more-btn" onClick={handleViewMore}>
          View more
        </button>
      )}
    </section>
  );

  return content;
};

export default FeaturedCars;