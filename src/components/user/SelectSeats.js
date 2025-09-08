import React, { useState, useEffect } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { getSeats } from "../../services/seatService";
import { getScheduleById } from "../../services/scheduleService";
import SeatGrid from "./SeatGrid";
import { createBooking } from "../../services/bookingService";

function SelectSeats() {
  const { scheduleId } = useParams();
  const [seats, setSeats] = useState([]);
  const [busType, setBusType] = useState("");
  const [baseFare, setBaseFare] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState([]); // full seat objects
  const [fare, setFare] = useState(0);

  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    console.log("🔑 Role from localStorage:", role, "UserId:", userId);

    if (!role || role.toLowerCase() !== "user") {
      console.warn("⚠️ Invalid or missing role. Redirecting to login.");
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        console.log(" Fetching schedule for scheduleId:", scheduleId);
        const scheduleResponse = await getScheduleById(scheduleId);
        const scheduleData = scheduleResponse.data;

        setBusType(scheduleData.route.busType || "Unknown");
        setBaseFare(scheduleData.route.fare || 0);

        console.log(" Fetching seats for scheduleId:", scheduleId);
       
        const seatsResponse = await getSeats(scheduleId);
        let fetchedSeats = seatsResponse.data || [];

        
fetchedSeats = fetchedSeats.map((seat) => ({
  
  seatId: seat.seatId, //?? seat.seat_id,   
  seatNumber: seat.seatNumber,
  isBooked: seat.booked || false
}));

        console.log(" Normalized seats:", fetchedSeats);


        setSeats(fetchedSeats);
      } catch (error) {
        console.error("Error fetching schedule or seats:", error);
      }
    };
    fetchData();
  }, [scheduleId, navigate, role, userId]);

  const handleSeatSelect = (seat) => {//toggle
    if (seat.booked) return;

    const exists = selectedSeats.find((s) => s.seatId === seat.seatId);
    let newSelected;

    if (exists) {
      newSelected = selectedSeats.filter((s) => s.seatId !== seat.seatId);
    } else {
      newSelected = [...selectedSeats, seat];
    }

    setSelectedSeats(newSelected);
    let totalFare = newSelected.length * baseFare;
    //1 free seat
  if (newSelected.length >= 5) {
    const freeSeats = Math.floor(newSelected.length / 5); 
    totalFare -= freeSeats * baseFare;
  }
    setFare(totalFare);
  };

const handleBook = async () => {
  if (selectedSeats.length === 0) {
    alert(" select at least one seat ");
    return;
  }

  const userId = parseInt(localStorage.getItem("userId"));
  const username = localStorage.getItem("username") || "Passenger";
  const gender = localStorage.getItem("gender") || "Male";

  try {
    const bookingIds = [];

    for (let seat of selectedSeats) {
      const bookingDto = {
        userId,
        scheduleId: parseInt(scheduleId),
        seatNumber: seat.seatNumber,
        seatId: seat.seatId,
        passengerName: username,
        passengerGender: gender,
        totalAmount: baseFare,
        bookingStatus: "Pending", 
      };

      const response = await createBooking(bookingDto);
      bookingIds.push(response.data.bookingId);
    }

navigate(`/user/make-payment/${scheduleId}`, {
  state: {
    fare: fare,
    selectedSeats: selectedSeats.map((s) => s.seatNumber),
    seatIds: selectedSeats.map((s) => s.seatId),
    bookingIds
  }
});
  } catch (err) {
    console.error(err);
    alert("Some seats were already booked by another user. Please reselect seats.");
  }
};

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">
          Select Seats - {busType.replace("_", " ")}
        </h2>

        {seats.length > 0 ? (
          //props 
          <SeatGrid
            seats={seats}
            onSelect={handleSeatSelect}
            selectedSeats={selectedSeats.map((s) => s.seatId)}
            busType={busType}
          />
        ) : (
          <p>Loading seats... or no seats available.</p>
        )}

        <div className="mt-3">
          Selected Seats:{" "}
          {selectedSeats.map((s) => s.seatNumber).join(", ") || "None"} | Total
          Fare: ₹{fare}
        </div>

        <Button
          className="mt-3"
          onClick={handleBook}
          disabled={selectedSeats.length === 0}
        >
          Proceed to Booking
        </Button>
      </Card>
    </Container>
  );
}

export default SelectSeats;
