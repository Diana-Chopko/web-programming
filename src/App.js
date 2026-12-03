import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/header/header';
import Hero from './components/hero/hero';
import FeaturedCars from './components/featured_cars/featured_cars';
import Footer from './components/footer/footer';
import Catalog from './components/catalog/catalog';
import ItemPage from './components/item_page/item_page';
import Cart from './components/cart/cart';
import './App.css';

export const CarsContext = createContext();

const initialCars = [
  { id: 1, brand: 'Tesla', model: 'Model S', type: 'Electric', color: 'White', price: '79,990', image: '/images/tesla_model_s.jpg' },
  { id: 2, brand: 'BMW', model: 'M5 Competition', type: 'Sedan', color: 'Blue', price: '105,000', image: '/images/bmw_m5_competition.jpg' },
  { id: 3, brand: 'Audi', model: 'RS e-tron GT', type: 'Electric', color: 'Red', price: '104,900', image: '/images/audi_rs_etron_gt.jpg' },
  { id: 4, brand: 'Porsche', model: 'Taycan', type: 'Electric', color: 'White', price: '90,000', image: '/images/porsche_taycan.jpg' },
  { id: 5, brand: 'Mercedes', model: 'AMG GT', type: 'Coupe', color: 'Silver', price: '118,000', image: '/images/mercedes_amg_gt.jpg' },
  { id: 6, brand: 'Ford', model: 'Mustang', type: 'Coupe', color: 'Blue', price: '55,000', image: '/images/ford_mustang.jpg' }
];

/**
 * Main application component setting up routing, Redux store, and global car context.
 * @returns {JSX.Element} The root application layout.
 */
function App() {
  const [cars, setCars] = useState(initialCars);

  const content = (
    <Provider store={store}>
      <CarsContext.Provider value={{ cars, setCars }}>
        <Router>
          <div className="App">
            <Header />
            <Routes>
              <Route path="/" element={<><Hero /><FeaturedCars /></>} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/item/:id" element={<ItemPage />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CarsContext.Provider>
    </Provider>
  );

  return content;
}

export default App;