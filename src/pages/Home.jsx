import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { fetchProducts } from '../store/productSlice';
import InfoDisplayClass from '../components/InfoDisplayClass';
import InfoDisplayFunctional from '../components/InfoDisplayFunctional';

export const Home = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  // Calculate statistics
  const totalCatalog = items.length;
  
  // Find top discounted laptop
  let topDiscountedLaptop = null;
  let maxDiscountPercent = 0;

  items.forEach(laptop => {
    if (laptop && laptop.price && laptop.currentPrice) {
      const priceStr = String(laptop.price);
      const currPriceStr = String(laptop.currentPrice);
      const origPrice = parseFloat(priceStr.replace(/\./g, ''));
      const currPrice = parseFloat(currPriceStr.replace(/\./g, ''));
      if (origPrice && currPrice && origPrice > currPrice) {
        const discount = ((origPrice - currPrice) / origPrice) * 100;
        if (discount > maxDiscountPercent) {
          maxDiscountPercent = discount;
          topDiscountedLaptop = laptop;
        }
      }
    }
  });

  return (
    <div className="home-page py-5 animate-fade-in">
      <Container>
        {/* Hero Section */}
        <div className="hero-section text-center p-5 mb-5 rounded-4 position-relative overflow-hidden">
          <div className="hero-overlay"></div>
          <div className="hero-content position-relative z-index-1">
            <h1 className="display-4 fw-extrabold mb-3 text-white">
              Sleek. Modern. Performance.
            </h1>
            <p className="lead text-light mb-4 max-w-600 mx-auto">
              Welcome to the FPT Laptop Store Management Portal. View detailed catalog metrics, compare configurations, and edit product metadata with real-time API integrations.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button as={Link} to="/feature" variant="primary" size="lg" className="px-4 py-3 shadow-sm rounded-pill fw-bold">
                Launch Product Manager
              </Button>
              <Button as={Link} to="/about" variant="outline-light" size="lg" className="px-4 py-3 rounded-pill">
                Explore Curriculum Outcomes
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Statistics - LO2 demonstration */}
        <h3 className="section-title mb-4">Store Overview (Learning Outcome 2 Demo)</h3>
        
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading statistics...</span>
            </div>
          </div>
        ) : (
          <Row className="g-4 mb-5">
            <Col md={4}>
              <InfoDisplayClass 
                title="Catalog Size" 
                value={totalCatalog}
                subtext="Total unique laptop models stored in DB"
                icon="📁"
                colorClass="gradient-indigo"
              />
            </Col>
            
            <Col md={4}>
              <InfoDisplayFunctional 
                title="Comparison List" 
                value={useSelector((state) => state.products.comparisonList.length)}
                subtext="Laptops currently selected for comparison"
                icon="📊"
                colorClass="gradient-sunset"
              />
            </Col>
            
            <Col md={4}>
              <InfoDisplayFunctional 
                title="Top Promotion" 
                value={topDiscountedLaptop ? `${Math.round(maxDiscountPercent)}% OFF` : 'N/A'}
                subtext={topDiscountedLaptop ? topDiscountedLaptop.name.split(' ').slice(0, 4).join(' ') : 'No promotions running'}
                icon="🏷️"
                colorClass="gradient-emerald"
              />
            </Col>
          </Row>
        )}

        {/* Short Feature Highlight */}
        <Row className="g-4">
          <Col md={6}>
            <Card className="feature-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
              <Card.Body className="p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="feature-card-icon mb-3">🛠️</div>
                  <Card.Title className="fw-bold fs-4">Catalog CRUD Controller</Card.Title>
                  <Card.Text className="text-secondary">
                    Add new laptop items into the list with detailed specifications. Delete stale listings with full state synchronization. Fully simulated REST API operations.
                  </Card.Text>
                </div>
                <Button as={Link} to="/feature" variant="link" className="text-primary fw-semibold p-0 text-start mt-3">
                  Open Catalog Manager →
                </Button>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6}>
            <Card className="feature-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
              <Card.Body className="p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="feature-card-icon mb-3">⚡</div>
                  <Card.Title className="fw-bold fs-4">Global Store & Routing</Card.Title>
                  <Card.Text className="text-secondary">
                    Integrated with Redux Toolkit and Thunks for smooth asynchronous operations. The router features dynamic navigation, sub-routing, and lazy loading for optimized bundles.
                  </Card.Text>
                </div>
                <Button as={Link} to="/about" variant="link" className="text-primary fw-semibold p-0 text-start mt-3">
                  Read Technical Spec →
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
