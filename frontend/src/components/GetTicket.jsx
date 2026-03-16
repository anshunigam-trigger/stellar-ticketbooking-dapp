function GetTicket() {
  const handleGet = () => {
    alert("Fetching ticket from contract...");
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl">
      <h2 className="text-xl mb-4">Get Ticket</h2>

      <button
        onClick={handleGet}
        className="bg-green-500 px-4 py-2 rounded"
      >
        Get Ticket
      </button>
    </div>
  );
}

export default GetTicket;