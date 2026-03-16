function CancelTicket() {

  const handleCancel = () => {
    alert("Cancelling ticket...");
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl">
      <h2 className="text-xl mb-4">Cancel Ticket</h2>

      <button
        onClick={handleCancel}
        className="bg-red-500 px-4 py-2 rounded"
      >
        Cancel Ticket
      </button>
    </div>
  );
}

export default CancelTicket;