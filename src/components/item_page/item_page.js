import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { CarsContext } from '../../App';
import { addToCart } from '../../redux/actions';
import './item_page.css';

const AVAILABLE_COLORS = ['White', 'Black', 'Red', 'Blue', 'Silver'];
const TIRE_OPTIONS = ['Summer', 'Winter', 'All-Season'];

/**
 * Renders the single car details page with color, tire, and quantity selection.
 * @returns {JSX.Element} The item page component.
 */
const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useContext(CarsContext);
  const dispatch = useDispatch();

  const car = cars.find((c) => c.id === parseInt(id, 10));

  const [selectedColor, setSelectedColor] = useState(car ? car.color : 'White');
  const [selectedTires, setSelectedTires] = useState('Summer');
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (car) {
      const carWithOptions = {
        ...car,
        selectedColor,
        selectedTires,
      };
      dispatch(addToCart(carWithOptions, Number(quantity)));
    }
  };

  let content;

  if (!car) {
    content = (
      <section className="item-page">
        <h2>Car not found</h2>
        <button onClick={() => navigate('/catalog')} className="back-btn">
          Back to Catalog
        </button>
      </section>
    );
  } else {
    content = (
      <section className="item-page">
        <div className="item-card">
          <img
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="item-image"
          />
          <div className="item-info">
            <h2>{car.brand} {car.model}</h2>
            <p><strong>Type:</strong> {car.type}</p>
            <p className="item-price">Price: ${car.price}</p>

            <div className="item-variations" style={{ margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
              <div>
                <label htmlFor="car-color" style={{ marginRight: '8px' }}>
                  <strong>Color:</strong>
                </label>
                <select
                  id="car-color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  style={{ padding: '6px', borderRadius: '4px' }}
                >
                  {AVAILABLE_COLORS.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="car-tires" style={{ marginRight: '8px' }}>
                  <strong>Tire set:</strong>
                </label>
                <select
                  id="car-tires"
                  value={selectedTires}
                  onChange={(e) => setSelectedTires(e.target.value)}
                  style={{ padding: '6px', borderRadius: '4px' }}
                >
                  {TIRE_OPTIONS.map((tires) => (
                    <option key={tires} value={tires}>
                      {tires}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="item-cart-controls" style={{ margin: '16px 0' }}>
              <label htmlFor="car-quantity" style={{ marginRight: '8px' }}>
                Count:
              </label>
              <input
                id="car-quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                style={{ width: '60px', padding: '6px', marginRight: '10px' }}
              />
              <button
                onClick={handleAddToCart}
                className="add-to-cart-btn"
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#222',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Add to cart
              </button>
            </div>

            <button
              onClick={() => navigate('/catalog')}
              className="back-btn"
              style={{
                padding: '8px 16px',
                backgroundColor: '#fff',
                color: '#333',
                border: '1px solid #333',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Back to Catalog
            </button>
          </div>
        </div>
      </section>
    );
  }

  return content;
};

export default ItemPage;