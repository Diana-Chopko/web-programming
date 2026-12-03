import React from 'react';
import { Link } from 'react-router-dom';  
import './header.css';
import logoImage from './logo.jpg';

/**
 * Renders the top navigation header.
 * @returns {JSX.Element} The header component.
 */

const Header = () => {
  const content = (
    <header className="header">
      <div className="logo">
        <img src={logoImage} alt="AutoShop Logo" className="logo-img" />
        <span>AutoShop</span>
      </div>
      <nav className="nav">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/catalog">Catalog</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>
    </header>
  );
  return content;
};

export default Header;