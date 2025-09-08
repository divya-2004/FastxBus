import { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Form, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { registerUser, getAllUser, updateUser, deleteUserById } from '../../services/userService';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ userId: '', name: '', email: '', contactNumber: '', address: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (role !== 'Admin') {
      navigate('/login');
      return;
    }
    fetchUsers();
  }, [role, navigate]);

  const fetchUsers = async () => {
    try {
      const response = await getAllUser();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.match(/^[A-Za-z ]{3,50}$/)) tempErrors.name = 'Name must be 3-50 letters';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) tempErrors.email = 'Invalid email';
    if (!formData.contactNumber.match(/^\d{10}$/)) tempErrors.contactNumber = 'Contact must be 10 digits';
    if (!formData.address) tempErrors.address = 'Address required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      if (formData.userId) {
        await updateUser(formData);
      } else {
        await registerUser(formData);
      }
      setShowModal(false);
      setFormData({ userId: '', name: '', email: '', contactNumber: '', address: '' });
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Error saving user');
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUserById(userId);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">Manage Users</h2>
        <Button variant="primary" className="mb-3" onClick={() => setShowModal(true)}>Add User</Button>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.userId}>
                <td>{user.userId}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.contactNumber}</td>
                <td>{user.address}</td>
                <td>
                  <Button variant="warning" className="me-2" onClick={() => setFormData(user) || setShowModal(true)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(user.userId)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <Modal show={showModal} onHide={() => { setShowModal(false); setFormData({ userId: '', name: '', email: '', contactNumber: '', address: '' }); }}>
        <Modal.Header closeButton>
          <Modal.Title>{formData.userId ? 'Edit User' : 'Add User'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control type="text" name="contactNumber" value={formData.contactNumber} onChange={handleChange} isInvalid={!!errors.contactNumber} />
              <Form.Control.Feedback type="invalid">{errors.contactNumber}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} isInvalid={!!errors.address} />
              <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
            </Form.Group>
            <Button variant="primary" type="submit">Save</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default ManageUsers;