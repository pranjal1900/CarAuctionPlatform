import { useState } from "react";

const AuctionTimePopup = ({ setIsOpenPopup, onSubmit }: { setIsOpenPopup: (open: boolean) => void, onSubmit: (selectedDate: string) => void }) => {
  const [date, setDate] = useState("2024-09-03"); // Default date format: YYYY-MM-DD
  const [hour, setHour] = useState("23");
  const [minute, setMinute] = useState("59");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleConfirm = () => {
    if (isConfirmed) {
      const selectedDate = `${date} ${hour}:${minute}`;
      alert(`Auction End Time: ${selectedDate}`);
      // Return the selected date to the parent component
      setIsOpenPopup(false);
      onSubmit(selectedDate);
    } else {
      alert("Please confirm that you want to change the auction time.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h2 className="text-xl font-bold mb-4 text-center">Endre tid på auksjon</h2>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Når skal auksjonen avsluttes?</label>
          <input
            type="date"
            className="border border-gray-300 rounded p-2 w-full"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Klokkeslett:</label>
          <div className="flex space-x-2">
            <select
              className="border border-gray-300 rounded p-2"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
            >
              {
                Array.from({ length: 24 }, (_, i) => i).map(h => (
                    <option key={h} value={h.toString().padStart(2, '0')}>
                  {h.toString().padStart(2, '0')}
                </option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded p-2"
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              >
              {
              Array.from({ length: 60 }, (_, i) => i).map(m => (
                <option key={m} value={m.toString().padStart(2, '0')}>
                  {m.toString().padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4 flex items-center space-x-2">
          <input
            type="checkbox"
            className="form-checkbox h-4 w-4 text-red-600"
            checked={isConfirmed}
            onChange={() => setIsConfirmed(!isConfirmed)}
          />
          <label className="text-sm">Vennligst bekreft at du ønsker å endre tid på følgende auksjon</label>
        </div>

        <div className="flex justify-between">
          <button
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            onClick={handleConfirm}
          >
            BEKREFT
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            onClick={() => setIsOpenPopup(false)}
          >
            AVBRUTT
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuctionTimePopup;
