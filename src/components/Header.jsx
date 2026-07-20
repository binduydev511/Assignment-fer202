import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';

export const Header = () => {
  const { items, comparisonList } = useSelector((state) => state.products);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="custom-navbar py-3 sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo d-flex align-items-center gap-2">
          <span className="brand-icon">💻</span>
          <span className="brand-text">LaptopStore</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto gap-2">
            <NavLink to="/" end className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/feature" className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
              Product Manager
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link nav-link-custom ${isActive ? 'active' : ''}`}>
              About
            </NavLink>
          </Nav>
          
          <Nav className="ms-auto align-items-center gap-3">
            <div className="nav-stat-item d-none d-md-flex align-items-center gap-2">
              <span className="text-secondary small">Total Catalog:</span>
              <Badge bg="info" pill>{items.length}</Badge>
            </div>
            
            <div className="nav-stat-item d-flex align-items-center gap-2">
              <span className="text-secondary small">Comparison:</span>
              <Badge bg="danger" pill>{comparisonList.length}</Badge>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
