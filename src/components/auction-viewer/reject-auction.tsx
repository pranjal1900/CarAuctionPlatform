import React, { useState } from 'react';
import 'react-quill/dist/quill.snow.css'; // Import styles for react-quill
import ReactQuill from 'react-quill';
import { Button } from '@/components/ui/button'; // Assuming you have a Button component

const RejectionReasonModal = ({ isOpen, onClose, onSubmit }) => {
  const [message, setMessage] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (value) => {
    setMessage(value);
  };

  const handleSubmit = () => {
    if (isConfirmed) {
      console.log('Submitting rejection reason:', message); 
      onSubmit(message); // Submit the rejection reason
      onClose(); // Close the modal after submitting
    } else {
      alert('Please confirm the auction rejection.');
    }
  };

  return isOpen ? (
    <div
      id="modal-overlay"
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
        <h2 className="text-xl font-semibold text-red-500 mb-4">
          Grunn til hvorfor ikke auksjonen blir godkjent
        </h2>

        <ReactQuill
          value={message}
          onChange={handleChange}
          className="mb-4"
          placeholder="Skriv inn grunnen her..."
        />

        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            id="confirmChanges"
            checked={isConfirmed}
            onChange={() => setIsConfirmed(!isConfirmed)}
            className="mr-2"
          />
          <label htmlFor="confirmChanges" className="text-sm">
            Vennligst bekreft at følgende auksjon ikke blir godkjent
          </label>
        </div>

        <div className="flex justify-between space-x-2">
          <Button onClick={onClose} className="bg-red-500 text-white">
            AVBRUTT
          </Button>
          <Button onClick={handleSubmit} className="bg-green-500 text-white">
            BEKREFT
          </Button>
        </div>
      </div>
    </div>
  ) : null;
};

export default RejectionReasonModal;
