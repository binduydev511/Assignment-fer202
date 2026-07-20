import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import axios from 'axios';

export const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  const [localProduct, setLocalProduct] = useState(null);
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  const product = items.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  useEffect(() => {
    if (product) {
      setLocalProduct(product);
    } else if (id) {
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
    }
  }, [product, id]);

  if (loading || localLoading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading product details...</div>;
  }

  if (localError || !localProduct) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <p style={{ color: 'red' }}>{localError || 'Product not found.'}</p>
        <Link to="/feature" className="btn-back-home">Back Home</Link>
      </div>
    );
  }

  // Calculate discount
  const origStr = String(localProduct.price);
  const currStr = String(localProduct.currentPrice);
  const orig = parseFloat(origStr.replace(/\./g, ''));
  const curr = parseFloat(currStr.replace(/\./g, ''));
  const discount = orig && curr && orig > curr ? Math.round(((orig - curr) / orig) * 100) : 0;

  return (
    <div className="detail-container">
      {/* Dark title bar matching screenshot */}
      <div className="detail-title">{localProduct.name}</div>

      <img
        src={`/images/${localProduct.image}`}
        alt={localProduct.name}
        className="detail-image"
        onError={(e) => { e.target.src = '/images/laptop1.png'; }}
      />

      <p className="detail-description">{localProduct.description}</p>

      <div className="detail-price-row">
        <span className="detail-price-label">Price: </span>
        <span>{localProduct.price} đ</span>
      </div>

      <div className="detail-price-row">
        <span className="detail-price-label">Current Price: </span>
        <span>{localProduct.currentPrice} đ</span>
      </div>

      {discount > 0 && (
        <div className="detail-price-row">
          <span className="detail-price-label">Discount: </span>
          <span className="detail-discount">{discount} %</span>
        </div>
      )}

      <div style={{ marginTop: '20px' }}>
        <Link to="/feature" className="btn-back-home">Back Home</Link>
        <Link to={`/feature/${localProduct.id}/edit`} className="btn-edit">Edit</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
