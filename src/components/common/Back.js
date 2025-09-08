// src/components/BackButton.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";

function Back() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back one page in browser history
  };

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
      <Button variant="secondary" onClick={handleBack}>
        ← Back
      </Button>
    </div>
  );
}

export default Back;
