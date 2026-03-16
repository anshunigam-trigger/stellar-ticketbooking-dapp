import BookTicket from "./components/BookTicket";
import GetTicket from "./components/GetTicket";
import CancelTicket from "./components/CancelTicket";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        Stellar Ticket Booking DApp
      </h1>

      <div className="grid gap-8">
        <BookTicket />
        <GetTicket />
        <CancelTicket />
      </div>
    </div>
  );
}

export default App;