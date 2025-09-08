import React from "react";
import { Container, Row, Col, Card, Accordion } from "react-bootstrap";
import { FaBusAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import HomeSearch from "./HomeSearch";

function Home() {
  const travels = [
    { id: 1, name: "ABC Travels", logo: `${process.env.PUBLIC_URL}/image1.png` },
    { id: 2, name: "KPY Travels", logo: `${process.env.PUBLIC_URL}/image1.png` },
    { id: 3, name: "KPN Travels", logo: `${process.env.PUBLIC_URL}/image1.png` },
    { id: 4, name: "RBC Travels", logo: `${process.env.PUBLIC_URL}/image1.png` },
    { id: 5, name: "Chennai Express", logo: `${process.env.PUBLIC_URL}/image1.png` },
    { id: 6, name: "Mumbai Travels", logo: `${process.env.PUBLIC_URL}/image1.png` },
  ];

  return (
    <div >
    
      <div
        className="text-white text-start py-5"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/bus1.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "48vh",
          
        }}
      >
        <Container>
          <Row>
            <Col >
              <h1 className="display-4 fw-bold">Welcome to FastX</h1>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Search */}
      <Container >
        <HomeSearch />
      </Container>

      {/* Promo Section */}
      <Container className="mt-4">
        <div className="bg-white rounded shadow p-3 d-flex align-items-center">
          <img
            src={`${process.env.PUBLIC_URL}/image1.png`}
            alt="Bus Icon"
            
            style={{ width: "80px" }}
          />
          <div>
            <h5>Book your bus tickets at the best price!</h5>
            <p className="mb-0 text-muted">🎉 Special Offer: Book 4 seats & Get 1 Seat FREE!</p>
            
          </div>
        </div>
      </Container>

      {/* Travels */}
      <Container className="mt-4">
        <h4 className="fw-bold mb-3">Top Private Travels</h4>
        <div className="d-flex overflow-auto">
          {travels.map((travel) => (
            <Card
              key={travel.id}
              className="me-3 flex-shrink-0 shadow"
              style={{ width: "12rem", borderRadius: "12px" }}
            >
              <Card.Body className="text-center">
                <img
                  src={travel.logo}
                  alt={travel.name}
                  style={{ width: "60px", marginBottom: "8px" }}
                />
                <Card.Title className="h6">{travel.name}</Card.Title>
                <FaBusAlt size={20} className="text-primary" />
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>

      {/* About FastX*/}
      <Container className="mt-5 mb-5">
        <h2 className="fw-bold text-center mb-4">About FastX</h2>
        <p className="text-muted fs-5 text-center" style={{ maxWidth: "800px", margin: "0 auto" }}>
          FastX is your one-stop online bus booking platform, designed to make travel
          simple, quick, and affordable. With just a few clicks, you can search bus
          routes, compare fares, choose your preferred operator, and book your seat
          securely.
        </p>
        <p className="text-muted fs-5 text-center" style={{ maxWidth: "800px", margin: "0 auto" }}>
          Whether you’re planning in advance or booking last minute, FastX ensures a
          smooth travel experience with trusted bus operators across the country.
        </p>
      </Container>

      {/* FAQ  */}
      <Container className="mb-5">
        <h4 className="fw-bold text-center mb-4">Frequently Asked Questions</h4>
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
      <Container className="text-center py-4 bg-light rounded shadow-sm mb-4">
        <h4 className="fw-bold mb-3">Contact Us</h4>
        <p className="mb-2">
          <FaPhoneAlt className="text-primary me-2" /> +91 044 1234 5678
        </p>
        <p>
          <FaEnvelope className="text-primary me-2" /> support@fastx.com
        </p>
      </Container>
    </div>
  );
}

export default Home;
