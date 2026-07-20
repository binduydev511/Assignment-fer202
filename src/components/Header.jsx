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
            <Nav.Link as={NavLink} to="/" end className={({ isActive }) => isActive ? 'nav-link-custom active' : 'nav-link-custom'}>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/feature" className={({ isActive }) => isActive ? 'nav-link-custom active' : 'nav-link-custom'}>
              Product Manager
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className={({ isActive }) => isActive ? 'nav-link-custom active' : 'nav-link-custom'}>
              About
            </Nav.Link>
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
