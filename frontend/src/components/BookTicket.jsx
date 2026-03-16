import { useState } from "react";

function BookTicket() {
  const [event, setEvent] = useState("");
  const [seat, setSeat] = useState("");

  const handleBook = () => {
    alert(`Booking Ticket for ${event} seat ${seat}`);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl">
      <h2 className="text-xl mb-4">Book Ticket</h2>

      <input
        className="p-2 text-black w-full mb-2"
        placeholder="Event Name"
        onChange={(e) => setEvent(e.target.value)}
      />

      <input
        className="p-2 text-black w-full mb-4"
        placeholder="Seat Number"
        onChange={(e) => setSeat(e.target.value)}
      />

      <button
        onClick={handleBook}
        className="bg-blue-500 px-4 py-2 rounded"
      >
        Book
      </button>
    </div>
  );
}

export default BookTicket;