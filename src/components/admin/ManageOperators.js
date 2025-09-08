import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Form, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import {
  addBusOperator,
  getAllBusOperator,
  updateBusOperator,
  deleteBusOperator,
} from '../../services/busOperatorService';

function ManageOperators() {
  const [operators, setOperators] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    operatorId: '',
    name: '',
    email: '',
    contactNumber: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  useEffect(() => {
    console.log("Token:", localStorage.getItem("token"));
  console.log("Role:", localStorage.getItem("role"));
    if (role !== 'Admin') {
      navigate('/login');
      return;
    }
    fetchOperators();
  }, [role, navigate]);
  

  const fetchOperators = async () => {
    try {
      const response = await getAllBusOperator();
      setOperators(response.data);
    } catch (error) {
      console.error('Error fetching operators:', error);
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.match(/^[A-Za-z ]{3,50}$/)) tempErrors.name = 'Name must be 3-50 letters';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) tempErrors.email = 'Invalid email';
    if (!formData.contactNumber.match(/^\d{10}$/)) tempErrors.contactNumber = 'Contact must be 10 digits';
    if (!formData.operatorId && !formData.password) tempErrors.password = 'Password is required for new operator';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddOperator = () => {
    setFormData({ operatorId: '', name: '', email: '', contactNumber: '', password: '' });
    setErrors({});
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (formData.operatorId) {
        await updateBusOperator(formData); 
      } else {
        await addBusOperator(formData); 
      }
      setShowModal(false);
      setFormData({ operatorId: '', name: '', email: '', contactNumber: '', password: '' });
      fetchOperators();
    } catch (error) {
      console.error('Error saving operator:', error);
      alert('Error saving operator');
    }
  };

  const handleDelete = async (operatorId) => {
    if (window.confirm('Are you sure you want to delete this operator?')) {
      try {
        await deleteBusOperator(operatorId);
        fetchOperators();
      } catch (error) {
        console.error('Error deleting operator:', error);
        alert('Error deleting operator');
      }
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">Manage Operators</h2>

        {/* registration */}
        <Button variant="primary" className="mb-3" onClick={handleAddOperator}>
          + Register New Operator
        </Button>

        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {operators.map((operator) => (
              <tr key={operator.operatorId}>
                <td>{operator.operatorId}</td>
                <td>{operator.name}</td>
                <td>{operator.email}</td>
                <td>{operator.contactNumber}</td>
                <td>
                  <Button
                    variant="warning"
                    className="me-2"
                    onClick={() => {
                      setFormData({ ...operator, password: '' }); // Password not editable here
                      setErrors({});
                      setShowModal(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(operator.operatorId)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      {/*  Edit */}
      <Modal
        show={showModal}
        onHide={() => {
          setShowModal(false);
          setFormData({ operatorId: '', name: '', email: '', contactNumber: '', password: '' });
        }}
      >
        <Modal.Header closeButton>
          <Modal.Title>{formData.operatorId ? 'Edit Operator' : 'Register Operator'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                type="text"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                isInvalid={!!errors.contactNumber}
              />
              <Form.Control.Feedback type="invalid">{errors.contactNumber}</Form.Control.Feedback>
            </Form.Group>

            {/* Show password field only for NEW operator */}
            {!formData.operatorId && (
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  isInvalid={!!errors.password}
                />
                <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
              </Form.Group>
            )}

            <Button variant="primary" type="submit">
              {formData.operatorId ? 'Update' : 'Register'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default ManageOperators;
