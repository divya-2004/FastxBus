import React from 'react';
import { Container, Card, Row, Col, ListGroup, Alert, Accordion } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaHistory, FaRoute, FaTags, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import HomeSearch from '../common/HomeSearch';

function UserDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  

  if (role !== 'User') navigate('/login');

  return (
    <div style={{ minHeight: '100vh' }}>
      <div
        className="text-white text-start py-5"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/bus1.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '43vh',
          position: 'relative',
        }}
      >
        <Container>
          <Row>
            <Col md={8}>
              <h1 className="display-4 fw-bold">
                Welcome to Fastx!
              </h1>
             
            </Col>
          </Row>
        </Container>
      </div>
      <Container className="mt-n5">
        <HomeSearch />
      </Container>
      <Container className="mt-4">
        <div className="bg-white rounded shadow p-3 d-flex align-items-center">
          <img
            src={`${process.env.PUBLIC_URL}/image1.png`}
            alt="Bus Icon"
            className="me-2"
            style={{ width: '100px' }}
          />
          <div>
            <h5>Book your bus tickets at the best price!</h5>
            <p className="mb-0 text-muted">🎉 Special Offer: Book 4 seats & Get 1 Seat FREE!</p>
          </div>
        </div>
      </Container>

      {/* Quick Actions Section */}
      <Container className="mt-4">
      
        <ListGroup horizontal className="justify-content-center">
          <ListGroup.Item
            action
            className="text-center shadow-sm"
            onClick={() => navigate('/user/booking-history')}
          >
            <FaHistory className="text-primary mb-2" size={25} />
            <div>View Booking History</div>
          </ListGroup.Item>
        </ListGroup>
      </Container>

      <Container className="mt-5">
        <h4 className="mb-3 text-center">Popular Routes at Best Price Ever!!</h4>
        <div className="d-flex flex-row flex-nowrap overflow-auto">
          {[
            { route: 'Chennai ➝ Bangalore', price: '₹499' },
            { route: 'Bangalore ➝ Kerala', price: '₹599' },
            { route: 'Mumbai ➝ Pune', price: '₹399' },
            { route: 'Delhi ➝ Jaipur', price: '₹699' },
            { route: 'Chennai ➝ Coimbatore', price: '₹449' },
          ].map((r, index) => (
            <Card key={index} className="me-3 shadow-sm" style={{ minWidth: '200px' }}>
              <Card.Body className="text-center">
                <FaRoute className="text-success mb-2" size={20} />
                <Card.Title className="h6">{r.route}</Card.Title>
                <Card.Text className="fw-bold text-primary">{r.price}</Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>

      {/* Special Offer Banner */}
      <Container className="mt-4">
        <Alert variant="warning" className="text-center shadow-sm">
          <FaTags className="me-2" />
          🎉 Special Offer: Book 4 seats & Get 1 Seat FREE!
        </Alert>
      </Container>

      {/* FAQ  */}
      <Container className="mt-5">
        <h4 className="fw-bold text-center mb-3">Frequently Asked Questions</h4>
        <Accordion>
          
          <Accordion.Item eventKey="0">
            <Accordion.Header>How can I do booking?</Accordion.Header>
            <Accordion.Body>
              Use the search box above, select your route, pick a seat, and make a secure payment.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Can I cancel booking?</Accordion.Header>
            <Accordion.Body>
              Yes, you can cancel anytime from your booking history page as per the cancellation policy.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>When can I get my refund?</Accordion.Header>
            <Accordion.Body>
              Refunds are processed within 3-5 business days to your original payment method.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>

      {/* Contact Us Section */}
      <Container className="text-center py-4 bg-light rounded shadow-sm my-4">
        <h4 className="fw-bold mb-3">Contact Us</h4>
        <p className="mb-2">
          <FaPhoneAlt className="text-primary me-2" /> +044 1234 5678
        </p>
        <p>
          <FaEnvelope className="text-primary me-2" /> support@fastx.com
        </p>
      </Container>
    </div>
  );
}

export default UserDashboard;
