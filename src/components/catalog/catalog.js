import React, { useState, useEffect } from 'react';
import { fetchCars } from '../../api/carsApi';
import Loader from '../loader/loader';
import CarCard from '../car_card/car_card';
import './catalog.css';

/**
 * Renders the full catalog page with search and filtering capabilities.
 * @returns {JSX.Element} The catalog component.
 */
const Catalog = () => {
  const [cars, setCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    const loadCars = async () => {
      setIsLoading(true);
      try {
        const data = await fetchCars(searchTerm, filterType);
        setTimeout(() => {
          setCars(data);
          setIsLoading(false);
        }, 1000);

      } catch (error) {
        console.error("Помилка завантаження авто з бекенду:", error);
        setIsLoading(false);
      }
    };

    loadCars();
  }, [searchTerm, filterType]);

  const content = (
    <section className="catalog">
      <h2>Full Catalog</h2>
      <div className="filters">
        <input 
          type="text" 
          placeholder="Search brand or model..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="All">All Types</option>
          <option value="Electric">Electric</option>
          <option value="Sedan">Sedan</option>
          <option value="Coupe">Coupe</option>
        </select>
      </div>
      
      <div className="car-grid">
        {isLoading ? (
          <Loader />
        ) : cars.length > 0 ? (
          cars.map(car => (
            <CarCard 
              key={car.id} 
              id={car.id}
              brand={car.brand} 
              model={car.model} 
              price={car.price} 
              image={car.image} 
            />
          ))
        ) : (
          <p>Не знайдено жодного авто</p>
        )}
      </div>
    </section>
  );

  return content;
};

export default Catalog;