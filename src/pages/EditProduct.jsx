import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, updateProduct } from '../store/productSlice';
import axios from 'axios';

export const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    currentPrice: '',
    image: '',
  });

  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState('');
  const [formError, setFormError] = useState('');

  const product = items.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        currentPrice: product.currentPrice,
        image: product.image,
      });
    } else if (id) {
      setLocalLoading(true);
      axios.get(`http://localhost:3001/products/${id}`)
        .then((res) => {
          const data = res.data;
          setFormData({
            name: data.name,
            description: data.description,
            price: data.price,
            currentPrice: data.currentPrice,
            image: data.image,
          });
          setLocalLoading(false);
        })
        .catch((err) => {
          setLocalError(err.message || 'Product not found');
          setLocalLoading(false);
        });
    }
  }, [product, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const { name, description, price, currentPrice } = formData;
    if (!name.trim()) return setFormError('Name is required.');
    if (!description.trim()) return setFormError('Description is required.');
    if (!price.trim()) return setFormError('Price is required.');
    if (!currentPrice.trim()) return setFormError('Current Price is required.');

    dispatch(updateProduct({ id, updatedData: formData }))
      .unwrap()
      .then(() => {
        navigate(`/feature/${id}`);
      })
      .catch((err) => {
        setFormError(err || 'Failed to update product');
      });
  };

  if (loading || localLoading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading product...</div>;
  }

  if (localError) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <p style={{ color: 'red' }}>{localError}</p>
        <Link to="/feature" className="btn-back-home">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="edit-container">
      {/* Red title bar matching screenshot */}
      <div className="edit-title">Edit Product</div>

      {formError && <p style={{ color: 'red', textAlign: 'center' }}>{formError}</p>}

      <form onSubmit={handleSubmit}>
        <div className="edit-form-row">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="edit-form-row">
          <label>Description:</label>
          <input type="text" name="description" value={formData.description} onChange={handleChange} />
        </div>
        <div className="edit-form-row">
          <label>Price:</label>
          <input type="text" name="price" value={formData.price} onChange={handleChange} />
        </div>
        <div className="edit-form-row">
          <label>Current Price:</label>
          <input type="text" name="currentPrice" value={formData.currentPrice} onChange={handleChange} />
        </div>

        <div style={{ textAlign: 'center', marginTop: '15px' }}>
          <Link to={`/feature/${id}`} className="btn-back-home">Back Home</Link>
          <button type="submit" className="btn-save-product">Save Product</button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
