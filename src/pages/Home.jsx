import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../store/productSlice';
import InfoDisplayClass from '../components/InfoDisplayClass';
import InfoDisplayFunctional from '../components/InfoDisplayFunctional';

export const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, comparisonList } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  // Calculate statistics (LO3 - ES6 arrow functions, destructuring)
  const totalCatalog = items.length;

  // Find top discounted laptop (LO3 - template literals, arrow functions)
  let topDiscountedLaptop = null;
  let maxDiscountPercent = 0;

  items.forEach((laptop) => {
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
    <div style={{ padding: '20px', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '5px' }}>Welcome to Laptop Store Manager</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '25px' }}>
        FER202 ReactJS Assignment - Custom React Web Application
      </p>

      {/* LO2: Reusable Components Demo - Class & Functional */}
      <h3 style={{ marginBottom: '15px' }}>Store Overview (LO2 - Class & Functional Components)</h3>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading statistics...</p>
      ) : (
        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
          {/* Class Component (LO2) */}
          <InfoDisplayClass
            title="Catalog Size"
            value={totalCatalog}
            subtext="Total laptop models in database"
            icon="📁"
          />

          {/* Functional Component (LO2) */}
          <InfoDisplayFunctional
            title="Comparison List"
            value={comparisonList.length}
            subtext="Laptops selected for comparison"
            icon="📊"
          />

          {/* Functional Component (LO2) */}
          <InfoDisplayFunctional
            title="Top Promotion"
            value={topDiscountedLaptop ? `${Math.round(maxDiscountPercent)}% OFF` : 'N/A'}
            subtext={topDiscountedLaptop ? topDiscountedLaptop.name.split(' ').slice(0, 4).join(' ') : 'No promotions'}
            icon="🏷️"
          />
        </div>
      )}

      {/* Quick Links */}
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '250px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', padding: '20px' }}>
          <h4>🛠️ Product Manager</h4>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            View product list, add new laptops, and delete items. Full CRUD operations with REST API.
          </p>
          <Link to="/feature" className="btn-view-details">Open Product Manager</Link>
        </div>
        <div style={{ flex: 1, minWidth: '250px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', padding: '20px' }}>
          <h4>📋 About / LO Mapping</h4>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            View how this project maps to Learning Outcomes LO1-LO8 of the FER202 course.
          </p>
          <Link to="/about" className="btn-view-details">View LO Details</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
