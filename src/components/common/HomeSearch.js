import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBus,
  faMapMarkerAlt,
  faCalendarAlt,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";

const cities = ["Kerala", "Bangalore", "Chennai", "Hyderabad"];

function HomeSearch() {
  const today = new Date().toISOString().split("T")[0];
  const [formData, setFormData] = useState({ origin: "", destination: "", date: today });
  const [errors, setErrors] = useState({});
  const [suggestions, setSuggestions] = useState({ origin: [], destination: [] });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "origin" || name === "destination") {
      const filtered = cities.filter((city) =>
        city.toLowerCase().startsWith(value.toLowerCase())
      );
      setSuggestions({ ...suggestions, [name]: filtered });
    }
  };

  const selectSuggestion = (name, value) => {
    setFormData({ ...formData, [name]: value });
    setSuggestions({ ...suggestions, [name]: [] });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.date || formData.date < today) {
      tempErrors.date = "Choose a valid date";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const params = new URLSearchParams();
    if (formData.origin) params.append("from", formData.origin);
    if (formData.destination) params.append("to", formData.destination);
    params.append("date", formData.date);

    navigate(`/user/search?${params.toString()}`);
  };

  return (
    <div className="d-flex justify-content-center mt-3">
      <form
        className="shadow rounded-pill p-3 bg-white d-flex align-items-center gap-3"
        style={{ maxWidth: "1000px", width: "90%" }}
        onSubmit={handleSubmit}
      >
        {/* Origin */}
        <div className="input-group flex-grow-1">
          <span className="input-group-text bg-light border-0">
            <FontAwesomeIcon icon={faBus} />
          </span>
          <input
            type="text"
            className="form-control border-0"
            placeholder="From"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
          />
          {suggestions.origin.length > 0 && (
            <div className="list-group position-absolute mt-5 w-100">
              {suggestions.origin.map((city) => (
                <button
                  key={city}
                  type="button"
                  className="list-group-item list-group-item-action"
                  onClick={() => selectSuggestion("origin", city)}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Destination */}
        <div className="input-group flex-grow-1">
          <span className="input-group-text bg-light border-0">
            <FontAwesomeIcon icon={faMapMarkerAlt} />
          </span>
          <input
            type="text"
            className="form-control border-0"
            placeholder="To"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
          />
          {suggestions.destination.length > 0 && (
            <div className="list-group position-absolute mt-5 w-100">
              {suggestions.destination.map((city) => (
                <button
                  key={city}
                  type="button"
                  className="list-group-item list-group-item-action"
                  onClick={() => selectSuggestion("destination", city)}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date */}
        <div className="input-group flex-grow-1">
          <span className="input-group-text bg-light border-0">
            <FontAwesomeIcon icon={faCalendarAlt} />
          </span>
          <input
            type="date"
            className="form-control border-0"
            name="date"
            min={today}
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        {/* Button */}
        <button type="submit" className="btn btn-danger rounded-pill px-4">
          <FontAwesomeIcon icon={faSearch} /> 
        </button>
      </form>
    </div>
  );
}

export default HomeSearch;
