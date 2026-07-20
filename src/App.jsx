import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ProductDetail from './pages/ProductDetail';
import EditProduct from './pages/EditProduct';

// Lazy-load the Main Feature page (LO7)
const ProductManagerLazy = lazy(() => import('./pages/ProductManager'));

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Main Feature - Lazy Loaded (LO7) */}
          <Route
            path="/feature"
            element={
              <Suspense fallback={<div style={{ textAlign: 'center', padding: '50px' }}>Loading page...</div>}>
                <ProductManagerLazy />
              </Suspense>
            }
          />
          
          <Route path="/feature/:id" element={<ProductDetail />} />
          <Route path="/feature/:id/edit" element={<EditProduct />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
