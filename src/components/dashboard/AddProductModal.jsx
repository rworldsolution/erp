import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function AddProductModal({ show, onClose, onAddProduct }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('49.00');
  const [orders, setOrders] = useState('25');
  const [stock, setStock] = useState('120');
  const [category, setCategory] = useState('tshirt');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const numericPrice = Math.max(0, parseFloat(price) || 0);
    const numericOrders = Math.max(0, parseInt(orders, 10) || 0);
    const numericStock = Math.max(0, parseInt(stock, 10) || 0);

    onAddProduct({
      id: Date.now(),
      name: name.trim(),
      date: '28 Nov 2026',
      price: numericPrice,
      orders: numericOrders,
      stock: numericStock,
      amount: Math.round(numericPrice * numericOrders),
      category,
      bg: '#e8effa',
      color: '#405189',
    });
    setName('');
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: 16, fontWeight: 600 }}>Add New Product</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-medium">Product Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Modern Leather Backpack"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>
          <div className="row g-2">
            <div className="col-6">
              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium">Price ($)</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </Form.Group>
            </div>
            <div className="col-6">
              <Form.Group className="mb-3">
                <Form.Label className="small fw-medium">Category Icon</Form.Label>
                <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="tshirt">Apparel</option>
                  <option value="chair">Chair</option>
                  <option value="cup">Drinkware</option>
                  <option value="sofa">Sofa</option>
                  <option value="helmet">Accessories</option>
                </Form.Select>
              </Form.Group>
            </div>
            <div className="col-6">
              <Form.Group>
                <Form.Label className="small fw-medium">Initial Orders</Form.Label>
                <Form.Control
                  type="number"
                  value={orders}
                  onChange={(e) => setOrders(e.target.value)}
                  required
                />
              </Form.Group>
            </div>
            <div className="col-6">
              <Form.Group>
                <Form.Label className="small fw-medium">Stock</Form.Label>
                <Form.Control
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </Form.Group>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            size="sm"
            style={{ backgroundColor: '#0ab39c', borderColor: '#0ab39c' }}
          >
            Save Product
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
