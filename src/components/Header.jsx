import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

export const Header = () => {
  const { items, comparisonList } = useSelector((state) => state.products);

  return (
    <nav className="simple-navbar">
      <Link to="/" className="brand">💻 LaptopStore</Link>
      <NavLink to="/" end style={({ isActive }) => ({ color: isActive ? '#5bc0de' : '#fff' })}>
        Home
      </NavLink>
      <NavLink to="/feature" style={({ isActive }) => ({ color: isActive ? '#5bc0de' : '#fff' })}>
        Product Manager
      </NavLink>
      <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? '#5bc0de' : '#fff' })}>
        About
      </NavLink>
      <span style={{ marginLeft: 'auto', color: '#aaa', fontSize: '0.85rem' }}>
        Catalog: {items.length} | Compare: {comparisonList.length}
      </span>
    </nav>
  );
};

export default Header;
