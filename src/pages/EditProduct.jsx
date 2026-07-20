import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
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

  // Find product from Redux store
  const product = items.find((p) => p.id === id);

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
      // Fetch directly if not in Redux store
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

  const formatVNPrice = (numStr) => {
    const cleanNum = numStr.replace(/\D/g, '');
    if (!cleanNum) return '';
    return new Intl.NumberFormat('vi-VN').format(Number(cleanNum));
  };

  const handlePriceBlur = (e) => {
    const { name, value } = e.target;
    const formatted = formatVNPrice(value);
    setFormData((prev) => ({
      ...prev,
      [name]: formatted,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const { name, description, price, currentPrice } = formData;

    if (!name.trim()) return setFormError('Product Name is required.');
    if (!description.trim()) return setFormError('Description is required.');
    if (!price.trim()) return setFormError('Original Price is required.');
    if (!currentPrice.trim()) return setFormError('Current Price is required.');

    dispatch(updateProduct({ id, updatedData: formData }))
      .unwrap()
      .then(() => {
        // Navigate back to details page
        navigate(`/feature/${id}`);
      })
      .catch((err) => {
        setFormError(err || 'Failed to update product details');
      });
  };

  if (loading || localLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" role="status" className="mb-3" />
        <h5 className="text-secondary">Loading product configuration...</h5>
      </Container>
    );
  }

  if (localError) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="rounded-4 border-0">
          <h4 className="fw-bold">Configuration Loading Failed</h4>
          <p>{localError}</p>
          <hr />
          <Button as={Link} to="/feature" variant="outline-danger" className="rounded-pill">
            Return to Product Manager
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="edit-product-page py-5 animate-fade-in">
      <Container className="d-flex justify-content-center">
        {/* Edit Form Panel matching Screen Layout (Image 4 bottom) */}
        <Card className="edit-panel border-0 rounded-4 overflow-hidden card-dark-glass p-4 text-white max-w-700 w-100 shadow-lg">
          <h3 className="text-center fw-bold mb-4">Edit Product</h3>
          
          {formError && <Alert variant="danger" className="py-2 px-3">{formError}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="editName">
              <Form.Label className="text-secondary small">Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control-dark"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="editDescription">
              <Form.Label className="text-secondary small">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control-dark"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="editPrice">
              <Form.Label className="text-secondary small">Price</Form.Label>
              <Form.Control
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                onBlur={handlePriceBlur}
                className="form-control-dark"
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="editCurrentPrice">
              <Form.Label className="text-secondary small">Current Price</Form.Label>
              <Form.Control
                type="text"
                name="currentPrice"
                value={formData.currentPrice}
                onChange={handleChange}
                onBlur={handlePriceBlur}
                className="form-control-dark"
              />
            </Form.Group>

            {/* Form actions matching design specs: Back Home in Blue, Save Product in Red */}
            <div className="d-flex justify-content-center gap-3">
              <Button
                as={Link}
                to={`/feature/${id}`}
                variant="primary"
                className="rounded px-4 py-2 fw-semibold"
              >
                Back Home
              </Button>
              <Button
                type="submit"
                variant="danger"
                className="rounded px-4 py-2 fw-semibold"
              >
                Save Product
              </Button>
            </div>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default EditProduct;
