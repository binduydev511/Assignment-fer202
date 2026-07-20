import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts, addProduct, deleteProduct } from '../store/productSlice';

export const ProductManager = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    currentPrice: '',
    image: 'laptop1.png',
  });

  const [formError, setFormError] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Handle Form Input Change (LO6 - useState + event handlers)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Handler (LO6 - event handling)
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const { name, description, price, currentPrice } = formData;

    if (!name.trim()) return setFormError('Product Name is required.');
    if (!description.trim()) return setFormError('Description is required.');
    if (!price.trim()) return setFormError('Price is required.');
    if (!currentPrice.trim()) return setFormError('Current Price is required.');

    const newProduct = {
      ...formData,
      id: Date.now().toString(),
    };

    dispatch(addProduct(newProduct))
      .unwrap()
      .then(() => {
        setFormData({
          name: '',
          description: '',
          price: '',
          currentPrice: '',
          image: 'laptop1.png',
        });
      })
      .catch((err) => {
        setFormError(err || 'Failed to add product');
      });
  };

  // Delete Handler (LO6 - event handling)
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
        <p>Error: {error}</p>
        <p>Please ensure json-server is running: <code>npm run server</code></p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1100px', margin: '0 auto' }}>

      {/* ====== Activity 1: Product List - Card Grid ====== */}
      <h2 className="product-list-title">Product List</h2>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: '#fff', border: '1px solid #ddd' }}>
          <h3>Product List</h3>
          <p>No products found.</p>
        </div>
      ) : (
        <div className="product-grid">
          {items.map((laptop) => (
            <div key={laptop.id} className="product-card">
              <img
                src={`/images/${laptop.image}`}
                alt={laptop.name}
                className="product-card-img"
                onError={(e) => { e.target.src = '/images/laptop1.png'; }}
              />
              <div className="product-card-body">
                <div className="product-card-name">{laptop.name}</div>
                <div className="product-card-desc">{laptop.description}</div>
                <div className="product-card-price-original">{laptop.price} đ</div>
                <div className="product-card-price-current">{laptop.currentPrice} đ</div>
                <div style={{ marginTop: '8px' }}>
                  <Link to={`/feature/${laptop.id}`} className="btn-view-details">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ====== Activity 2: Add Product Form ====== */}
      <div className="add-product-section" style={{ marginTop: '30px' }}>
        <div className="add-product-title">Add Product</div>
        
        {formError && <p style={{ color: 'red', textAlign: 'center' }}>{formError}</p>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <label>Description:</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <label>Price:</label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <label>Current Price:</label>
            <input
              type="text"
              name="currentPrice"
              value={formData.currentPrice}
              onChange={handleChange}
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            <button type="submit" className="btn-add-product">Add Product</button>
          </div>
        </form>
      </div>

      {/* ====== Activity 2: Product Table with Delete ====== */}
      <h2 className="product-list-title">Product List</h2>
      
      <table className="product-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Current Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((laptop, index) => (
            <tr key={laptop.id}>
              <td>{index + 1}</td>
              <td>{laptop.name}</td>
              <td>{laptop.description}</td>
              <td className="price-strikethrough">{laptop.price} đ</td>
              <td>{laptop.currentPrice} đ</td>
              <td>
                <Link to={`/feature/${laptop.id}`} className="btn-view-details" style={{ marginRight: '4px' }}>
                  Detail
                </Link>
                <button className="btn-delete" onClick={() => handleDelete(laptop.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductManager;
