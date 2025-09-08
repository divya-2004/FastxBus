import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaUserPlus, FaSignOutAlt, FaTachometerAlt, FaBus } from 'react-icons/fa';

function NavBar() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm border-bottom sticky-top">
  <Container>
    {/* Left */}
    <div className="d-flex align-items-center">
      <Navbar.Brand
        onClick={() => navigate('/')}
        role="button"
        className="fw-bold d-flex align-items-center me-3"
        style={{ cursor: 'pointer' }}
      >
        <FaBus className="me-2 text-primary" /> FastX
      </Navbar.Brand>
      
    </div>
      <Nav className="me-auto">
        {isLoggedIn && role === 'User' && (
          <Nav.Link onClick={() => navigate('/user/dashboard')} className="d-flex align-items-center">
            <FaTachometerAlt className="me-1" /> Dashboard
          </Nav.Link>
        )}
        {isLoggedIn && role === 'Operator' && (
          <Nav.Link onClick={() => navigate('/operator/dashboard')} className="d-flex align-items-center">
            <FaTachometerAlt className="me-1" /> Dashboard
          </Nav.Link>
        )}
        {isLoggedIn && role === 'Admin' && (
          <Nav.Link onClick={() => navigate('/admin/dashboard')} className="d-flex align-items-center">
            <FaTachometerAlt className="me-1" /> Dashboard
          </Nav.Link>
        )}
      </Nav>

      {/* Right  */}
      <Nav>
        {!isLoggedIn ? (
          <>
            <Nav.Link onClick={() => navigate('/login')} className="d-flex align-items-center">
              <FaUser className="me-1" /> Login
            </Nav.Link>
            <Button
              onClick={() => navigate('/register')}
              variant="primary"
              size="sm"
              className="ms-2 d-flex align-items-center"
            >
              <FaUserPlus className="me-1" /> Register
            </Button>
          </>
        ) : (
          <Button
            variant="outline-danger"
            size="sm"
            className="d-flex align-items-center"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-1" /> Logout
          </Button>
        )}
      </Nav>
  
  </Container>
</Navbar>

  );
}

export default NavBar;
