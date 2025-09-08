import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaRoute, FaCalendarAlt } from "react-icons/fa";

function OperatorDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  if (role !== "Operator") navigate("/login");

  const dashboardItems = [
    {
      title: "My Routes",
      icon: <FaRoute size={40} className="text-primary" />,
      path: "/operator/manage-routes",
      description: "View allocated bus routes",
    },
    {
      title: "My Schedules",
      icon: <FaCalendarAlt size={40} className="text-success" />,
      path: "/operator/manage-schedules",
      description: "View bus timings",
    },
   
  ];

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4 fw-bold">🚌 Operator Dashboard</h2>
      <Row className="g-4 justify-content-center">
        {dashboardItems.map((item, index) => (
          <Col key={index} md={4}>
            <Card
              className="shadow text-center p-4 h-100"
            
              onClick={() => navigate(item.path)}
            >
              <div className="mb-3">{item.icon}</div>
              <Card.Title className="fw-semibold">{item.title}</Card.Title>
              <Card.Text className="text-muted">{item.description}</Card.Text>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default OperatorDashboard;
