import React, { useContext, useState } from 'react';
import { CarsContext } from '../../App';
import CarCard from '../car_card/car_card';
import './catalog.css';

/**
 * Renders the full catalog page with search and filtering capabilities.
 * @returns {JSX.Element} The catalog component.
 */
const Catalog = () => {
  const { cars } = useContext(CarsContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || car.type === filterType;
    const result = matchesSearch && matchesType;
    
    return result;
  });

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
        </select>
      </div>
      <div className="car-grid">
        {filteredCars.map(car => (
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
    </section>
  );

  return content;
};

export default Catalog;