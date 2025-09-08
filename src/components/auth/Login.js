import  { useState } from 'react';
import { Card, Form, Button, Tabs, Tab } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';
import { FaTimes } from 'react-icons/fa';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await login({ email, password }, role.toLowerCase());

      let idField;
      if (role === 'User') idField = response.userId;
      else if (role === 'Admin') idField = response.adminId;
      else if (role === 'Operator') idField = response.operatorId;

      if (!idField) {
        alert(`Login failed: ${role} ID not returned by backend.`);
        return;
      }

      localStorage.setItem('token', response.token);
      localStorage.setItem('role', response.role);
      localStorage.setItem('userId', idField);

      navigate(
        role === 'Admin' ? '/admin' :
        role === 'Operator' ? '/operator' :
        '/user'
      );
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center position-fixed top-0 start-0 w-100 h-100"
      style={{
        backdropFilter: 'blur(3px)',
        zIndex: 9999,
      }}
    >
      <Card
        className="shadow border-0"
        style={{
          maxWidth: '800px',
          width: '90%',
          borderRadius: '12px',
        }}
      >
        {/* Close */}
        <Button
          variant="light"
          size="sm"
          onClick={() => navigate('/')}
          className="position-absolute top-0 end-0 m-2"
          style={{ width: '32px', height: '32px' }}>
          <FaTimes />
        </Button>

      
        <div className="d-flex flex-row w-100">
          {/* Image */}
          <div className="flex-fill bg-light">
            <img
              src="/image1.png"
              alt="Login Banner"
              className="w-100 h-100"
              style={{ objectFit: 'cover', minHeight: '100%' }}
            />
          </div>

          {/* Form */}
          <div className="flex-fill  p-4 d-flex flex-column justify-content-center">
            <h2 className="text-center mb-4">Login</h2>

            <Tabs
              activeKey={role}
              onSelect={(k) => setRole(k)}
              className="mb-3"
              justify
            >
              {['User', 'Operator', 'Admin'].map((r) => (
                <Tab eventKey={r} title={r} key={r}>
                  <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100">
                      Login as {r}
                    </Button>
                  </Form>
                </Tab>
              ))}
            </Tabs>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Login;
