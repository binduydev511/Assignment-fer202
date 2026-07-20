import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ProductDetail from './pages/ProductDetail';
import EditProduct from './pages/EditProduct';
import { Container, Spinner } from 'react-bootstrap';

// Lazy-load the Main Feature page (LO7)
const ProductManagerLazy = lazy(() => import('./pages/ProductManager'));

// Suspense Fallback Loader
const PageLoader = () => (
  <Container className="text-center py-5 my-5">
    <Spinner animation="border" variant="primary" size="lg" role="status" className="mb-3" />
    <p className="text-secondary fw-semibold">Lazy-loading page bundle...</p>
  </Container>
);

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-dark-theme text-white">
      {/* Header (Bootstrap Navbar + Redux State summary) */}
      <Header />
      
      {/* Main Pages Container */}
      <main className="flex-shrink-0">
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Main Feature - Lazy Loaded */}
          <Route 
            path="/feature" 
            element={
              <Suspense fallback={<PageLoader />}>
                <ProductManagerLazy />
              </Suspense>
            } 
          />
          
          <Route path="/feature/:id" element={<ProductDetail />} />
          <Route path="/feature/:id/edit" element={<EditProduct />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      
      {/* Sticky footer */}
      <Footer />
    </div>
  );
}

export default App;
