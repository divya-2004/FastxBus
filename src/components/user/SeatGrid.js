import React from "react";
import { Badge } from "react-bootstrap";
import { FaChair, FaBed } from "react-icons/fa";

function SeatGrid({ seats = [], selectedSeats = [], onSelect, busType = "" }) {
  //for seat row
  const chunk = (array, size) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) result.push(array.slice(i, i + size));
    return result;
  };

  const sortedSeats = [...seats].sort((a, b) =>
    a.seatNumber?.localeCompare(b.seatNumber, undefined, { numeric: true })
  );

  const renderRows = (rows, isSleeper = false) =>
    rows.map((row, idx) => (
      <div key={idx} className="d-flex gap-2 mb-2">
        {row.map((seat) => {
          if (!seat?.seatId || !seat?.seatNumber) return null;
          const isSelected = selectedSeats.includes(seat.seatId);

          return (
            <div
              key={seat.seatId}
              className={`d-flex flex-column justify-content-center align-items-center border border-primary rounded text-center`}
              style={{
                width: "55px",
                height: "55px",
                backgroundColor:
                  seat.isBooked
                    ? "#dc3545"
                    : isSelected
                    ? "#28a745"
                    : "white",
                color: seat.isBooked || isSelected ? "white" : "black",
                cursor: seat.isBooked ? "not-allowed" : "pointer",
                opacity: seat.isBooked ? 0.7 : 1,
                transition: "transform 0.2s ease",
              }}
              onClick={() => !seat.isBooked && onSelect(seat)}
              title={seat.seatNumber}
            >
              {isSleeper ? <FaBed /> : <FaChair />}
              <small>{seat.seatNumber}</small>
            </div>
          );
        })}
      </div>
    ));

  let content;
  if (busType.toLowerCase().includes("sleeper")) {
    const half = Math.ceil(sortedSeats.length / 2);
    const lowerRows = chunk(sortedSeats.slice(0, half), 4);//4 seats per row
    const upperRows = chunk(sortedSeats.slice(half), 4);

    content = (
      <div className="d-flex justify-content-center gap-5 flex-wrap">
        <div>
          <Badge bg="info" className="mb-2">
            Lower Deck
          </Badge>
          {renderRows(lowerRows, true)}
        </div>
        <div>
          <Badge bg="secondary" className="mb-2">
            Upper Deck
          </Badge>
          {renderRows(upperRows, true)}
        </div>
      </div>
    );
  } else {
    const rows = chunk(sortedSeats, 10);
    content = <div className="d-flex flex-column align-items-center">{renderRows(rows)}</div>;
  }

  return (
    <div className="d-flex flex-column align-items-center gap-3">
      {content || <p>No seats available</p>}
    </div>
  );
}

export default SeatGrid;
