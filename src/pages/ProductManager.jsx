import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Table, Alert, Spinner } from 'react-bootstrap';
import { fetchProducts, addProduct, deleteProduct, toggleComparison } from '../store/productSlice';

export const ProductManager = () => {
  const dispatch = useDispatch();
  const { items, loading, error, comparisonList } = useSelector((state) => state.products);

  // Form local state (LO6)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    currentPrice: '',
    image: 'laptop1.png', // default image selection
  });

  const [formError, setFormError] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Handle Form Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Helper to format raw number input into standard Vietnamese dot notation e.g. 20000000 -> 20.000.000
  const formatVNPrice = (numStr) => {
    const cleanNum = numStr.replace(/\D/g, '');
    if (!cleanNum) return '';
    return new Intl.NumberFormat('vi-VN').format(Number(cleanNum));
  };

  // Format inputs as user types or on blur
  const handlePriceBlur = (e) => {
    const { name, value } = e.target;
    const formatted = formatVNPrice(value);
    setFormData((prev) => ({
      ...prev,
      [name]: formatted,
    }));
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const { name, description, price, currentPrice } = formData;

    if (!name.trim()) return setFormError('Product Name is required.');
    if (!description.trim()) return setFormError('Description is required.');
    if (!price.trim()) return setFormError('Original Price is required.');
    if (!currentPrice.trim()) return setFormError('Current Price is required.');

    // Dispatch add action
    const newProduct = {
      ...formData,
      id: Date.now().toString(), // Generate temporary unique string ID
    };

    dispatch(addProduct(newProduct))
      .unwrap()
      .then(() => {
        // Reset form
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

  // Delete Handler
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this laptop from the catalog?')) {
      dispatch(deleteProduct(id));
    }
  };

  // Is product in comparison list?
  const isInComparison = (id) => {
    return comparisonList.some((p) => p.id === id);
  };

  return (
    <div className="product-manager py-5 animate-fade-in">
      <Container>
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <h2 className="text-white fw-bold mb-1">Laptop Catalog Manager</h2>
            <p className="text-secondary mb-0">Manage shop inventory, view details, and add or delete items.</p>
          </div>
          <div className="d-flex gap-2 mt-3 mt-sm-0">
            <Button 
              variant={viewMode === 'grid' ? 'primary' : 'outline-light'} 
              onClick={() => setViewMode('grid')}
              className="rounded-pill px-3"
            >
              Card Grid View
            </Button>
            <Button 
              variant={viewMode === 'table' ? 'primary' : 'outline-light'} 
              onClick={() => setViewMode('table')}
              className="rounded-pill px-3"
            >
              Table Admin View
            </Button>
          </div>
        </div>

        <Row className="g-4">
          {/* Add Product Form Column (LO6 / Activity 2) */}
          <Col lg={4}>
            <Card className="border-0 shadow-sm rounded-4 card-dark-glass p-3 sticky-top-offset">
              <Card.Body>
                <h4 className="fw-bold text-white mb-4">Add New Product</h4>
                
                {formError && <Alert variant="danger" className="py-2 px-3">{formError}</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label className="text-light-gray small">Product Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Laptop LG Gram 2023..."
                      className="form-control-dark"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formDescription">
                    <Form.Label className="text-light-gray small">Description Spec</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Core i5, 8GB RAM, 256GB SSD..."
                      className="form-control-dark"
                    />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="formPrice">
                        <Form.Label className="text-light-gray small">Price (VND)</Form.Label>
                        <Form.Control
                          type="text"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          onBlur={handlePriceBlur}
                          placeholder="e.g. 25.990.000"
                          className="form-control-dark"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="formCurrentPrice">
                        <Form.Label className="text-light-gray small">Current Price (VND)</Form.Label>
                        <Form.Control
                          type="text"
                          name="currentPrice"
                          value={formData.currentPrice}
                          onChange={handleChange}
                          onBlur={handlePriceBlur}
                          placeholder="e.g. 20.990.000"
                          className="form-control-dark"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4" controlId="formImage">
                    <Form.Label className="text-light-gray small">Product Image Asset</Form.Label>
                    <Form.Select
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      className="form-control-dark"
                    >
                      <option value="laptop1.png">Laptop Image 1 (LG Gram)</option>
                      <option value="laptop2.jpg">Laptop Image 2 (Acer Aspire)</option>
                      <option value="laptop3.png">Laptop Image 3 (Dell Vostro)</option>
                      <option value="laptop4.png">Laptop Image 4 (MSI Katana)</option>
                      <option value="laptop5.jpg">Laptop Image 5 (ASUS TUF)</option>
                      <option value="laptop6.png">Laptop Image 6 (ASUS Vivobook)</option>
                      <option value="laptop7.jpg">Laptop Image 7 (Acer Predator)</option>
                      <option value="laptop8.jpg">Laptop Image 8 (MSI Modern)</option>
                      <option value="laptop9.png">Laptop Image 9 (Acer Nitro)</option>
                      <option value="laptop10.png">Laptop Image 10 (Acer Swift)</option>
                    </Form.Select>
                  </Form.Group>

                  <Button type="submit" variant="primary" className="w-100 rounded-pill py-2.5 fw-bold shadow-sm">
                    Add Product
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Product List Column (LO7 / Activity 1 & 2) */}
          <Col lg={8}>
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" role="status" className="mb-3">
                  <span className="visually-hidden">Loading products...</span>
                </Spinner>
                <h5 className="text-secondary">Syncing with Laptop API...</h5>
              </div>
            ) : error ? (
              <Alert variant="danger" className="rounded-4 p-4 border-0">
                <h5 className="fw-bold">API Connection Error</h5>
                <p className="mb-0">{error}</p>
                <hr />
                <p className="small mb-0 text-secondary">
                  Please ensure your local REST server is running: <code>npm run server</code>
                </p>
              </Alert>
            ) : items.length === 0 ? (
              <Card className="border-0 shadow-sm rounded-4 card-dark-glass text-center p-5">
                <Card.Body>
                  <div className="no-products-icon mb-3">💻❌</div>
                  <h3 className="fw-bold text-white mb-2">No Products Found</h3>
                  <p className="text-secondary max-w-400 mx-auto mb-0">
                    The database is currently empty. Use the Add Product form on the left to register a new laptop.
                  </p>
                </Card.Body>
              </Card>
            ) : viewMode === 'grid' ? (
              /* Grid view matching Card Layout (Image 2) */
              <Row className="g-3">
                {items.map((laptop) => {
                  // Calculate discount percentage
                  const orig = parseFloat(laptop.price.replace(/\./g, ''));
                  const curr = parseFloat(laptop.currentPrice.replace(/\./g, ''));
                  const discount = orig && curr && orig > curr ? Math.round(((orig - curr) / orig) * 100) : 0;

                  return (
                    <Col sm={6} key={laptop.id} className="animate-fade-in-up">
                      <Card className="product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
                        {discount > 0 && (
                          <div className="discount-tag position-absolute top-0 end-0 bg-danger text-white px-3 py-1 rounded-bl-4 small fw-bold">
                            -{discount}%
                          </div>
                        )}
                        <div className="product-image-container bg-dark-glass d-flex align-items-center justify-content-center p-3">
                          <img
                            src={`/images/${laptop.image}`}
                            alt={laptop.name}
                            className="product-img"
                            onError={(e) => {
                              e.target.src = '/images/laptop1.png';
                            }}
                          />
                        </div>
                        <Card.Body className="d-flex flex-column justify-content-between p-4">
                          <div>
                            <h5 className="product-card-title fw-bold mb-2 text-white line-clamp-1">{laptop.name}</h5>
                            <p className="product-card-desc text-secondary small mb-3 line-clamp-2">{laptop.description}</p>
                            
                            <div className="price-section mb-3">
                              <span className="current-price fs-5 fw-bold text-primary">{laptop.currentPrice} đ</span>
                              {discount > 0 && (
                                <span className="original-price text-decoration-line-through text-secondary small ms-2">{laptop.price} đ</span>
                              )}
                            </div>
                          </div>

                          <div className="d-flex gap-2 mt-auto pt-2">
                            <Button
                              as={Link}
                              to={`/feature/${laptop.id}`}
                              variant="outline-primary"
                              size="sm"
                              className="w-100 rounded-pill"
                            >
                              View Details
                            </Button>
                            
                            <Button
                              variant={isInComparison(laptop.id) ? 'danger' : 'outline-danger'}
                              size="sm"
                              className="rounded-circle btn-comparison-toggle"
                              onClick={() => dispatch(toggleComparison(laptop))}
                              title={isInComparison(laptop.id) ? 'Remove from Comparison' : 'Add to Comparison'}
                            >
                              {isInComparison(laptop.id) ? '★' : '☆'}
                            </Button>

                            <Button
                              variant="outline-danger"
                              size="sm"
                              className="rounded-circle btn-delete-circle"
                              onClick={() => handleDelete(laptop.id)}
                              title="Delete Product"
                            >
                              🗑️
                            </Button>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  );
                })}
              </Row>
            ) : (
              /* Table View matching Admin Table Layout (Image 4) */
              <Card className="border-0 shadow-sm rounded-4 card-dark-glass overflow-hidden">
                <Card.Body className="p-0">
                  <div className="table-responsive">
                    <Table hover variant="dark" className="align-middle mb-0 custom-table">
                      <thead>
                        <tr>
                          <th className="px-4 py-3">#</th>
                          <th className="py-3">Name</th>
                          <th className="py-3">Description</th>
                          <th className="py-3 text-end">Original Price</th>
                          <th className="py-3 text-end">Current Price</th>
                          <th className="px-4 py-3 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((laptop, index) => (
                          <tr key={laptop.id} className="animate-fade-in-up">
                            <td className="px-4 text-secondary">{index + 1}</td>
                            <td className="fw-bold text-white max-w-150 text-truncate">{laptop.name}</td>
                            <td className="text-secondary small max-w-250 text-truncate" title={laptop.description}>
                              {laptop.description}
                            </td>
                            <td className="text-end text-secondary text-nowrap">{laptop.price} đ</td>
                            <td className="text-end text-primary fw-bold text-nowrap">{laptop.currentPrice} đ</td>
                            <td className="px-4">
                              <div className="d-flex justify-content-center gap-2">
                                <Button
                                  as={Link}
                                  to={`/feature/${laptop.id}`}
                                  variant="primary"
                                  size="sm"
                                  className="rounded-pill px-2.5 btn-sm-custom"
                                >
                                  View
                                </Button>
                                <Button
                                  as={Link}
                                  to={`/feature/${laptop.id}/edit`}
                                  variant="warning"
                                  size="sm"
                                  className="rounded-pill px-2.5 text-dark btn-sm-custom"
                                >
                                  Edit
                                </Button>
                                <Button
                                  variant="danger"
                                  size="sm"
                                  className="rounded-pill px-2.5 btn-sm-custom"
                                  onClick={() => handleDelete(laptop.id)}
                                >
                                  Delete
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductManager;
