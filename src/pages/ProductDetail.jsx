import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Card, Button, Spinner, Alert, Row, Col } from 'react-bootstrap';
import { fetchProducts, toggleComparison } from '../store/productSlice';
import axios from 'axios';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, loading, comparisonList } = useSelector((state) => state.products);

  const [localProduct, setLocalProduct] = useState(null);
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  // Find product from Redux store first
  const product = items.find((p) => p.id === id);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  useEffect(() => {
    // If not found in Redux (e.g. direct load), fetch directly from API
    if (!product && id) {
      setLocalLoading(true);
      axios.get(`http://localhost:3001/products/${id}`)
        .then((res) => {
          setLocalProduct(res.data);
          setLocalLoading(false);
        })
        .catch((err) => {
          setLocalError(err.message || 'Product not found');
          setLocalLoading(false);
        });
    } else {
      setLocalProduct(product);
    }
  }, [product, id]);

  if (loading || localLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" role="status" className="mb-3" />
        <h5 className="text-secondary">Loading product specifications...</h5>
      </Container>
    );
  }

  if (localError || !localProduct) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="rounded-4 border-0">
          <h4 className="fw-bold">Product Information Unavailable</h4>
          <p className="mb-0">{localError || 'The product with the specified ID could not be loaded from the inventory server.'}</p>
          <hr />
          <Button as={Link} to="/feature" variant="outline-danger" className="rounded-pill">
            Return to Product Manager
          </Button>
        </Alert>
      </Container>
    );
  }

  // Calculate discount percentage
  const orig = parseFloat(localProduct.price.replace(/\./g, ''));
  const curr = parseFloat(localProduct.currentPrice.replace(/\./g, ''));
  const discount = orig && curr && orig > curr ? Math.round(((orig - curr) / orig) * 100) : 0;

  const isCompared = comparisonList.some((p) => p.id === localProduct.id);

  return (
    <div className="product-detail-page py-5 animate-fade-in">
      <Container className="d-flex justify-content-center">
        {/* Detail Panel replicating Screenshot 5 layout exactly */}
        <Card className="detail-panel border-0 rounded-4 overflow-hidden card-dark-glass p-4 text-center text-white max-w-700 w-100 shadow-lg">
          
          {/* Header Title */}
          <h3 className="detail-title fw-bold mb-4">{localProduct.name}</h3>

          {/* Product Image Frame */}
          <div className="detail-image-wrapper mx-auto mb-4 bg-white rounded-3 p-3 d-flex align-items-center justify-content-center">
            <img 
              src={`/images/${localProduct.image}`} 
              alt={localProduct.name} 
              className="detail-img"
              onError={(e) => {
                e.target.src = '/images/laptop1.png';
              }}
            />
          </div>

          {/* Product Specs / Description */}
          <p className="detail-desc text-light-gray fs-5 mb-4 px-3">
            {localProduct.description}
          </p>

          {/* Price details */}
          <div className="detail-prices mb-4">
            <div className="detail-price-item mb-2">
              <span className="text-secondary">Price:</span>{' '}
              <span className="fs-5 text-decoration-line-through text-secondary">{localProduct.price} đ</span>
            </div>
            
            <div className="detail-price-item mb-2">
              <span className="text-secondary">Current Price:</span>{' '}
              <span className="fs-4 fw-bold text-primary">{localProduct.currentPrice} đ</span>
            </div>

            {discount > 0 && (
              <div className="detail-price-item mb-2">
                <span className="text-secondary">Discount:</span>{' '}
                <span className="fs-5 fw-bold text-danger">{discount} %</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-2">
            <Button 
              as={Link} 
              to="/feature" 
              variant="primary" 
              className="rounded px-4 py-2 fw-semibold"
            >
              Back Home
            </Button>
            
            <Button 
              as={Link} 
              to={`/feature/${localProduct.id}/edit`} 
              variant="danger" 
              className="rounded px-4 py-2 fw-semibold"
            >
              Edit
            </Button>

            <Button
              variant={isCompared ? 'warning' : 'outline-warning'}
              className="rounded px-4 py-2 fw-semibold"
              onClick={() => dispatch(toggleComparison(localProduct))}
            >
              {isCompared ? '★ Remove Compare' : '☆ Compare'}
            </Button>
          </div>

        </Card>
      </Container>
    </div>
  );
};

export default ProductDetail;
