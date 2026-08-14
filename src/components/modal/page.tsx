import React from "react";
import { Button } from "@/components/ui/button";

const Modal = ({ isOpen, onClose, onSave, message, setMessage }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-lg">
        <h2 className="text-lg font-semibold mb-4">Add Seller Message</h2>
        <textarea
          className="w-full p-2 border border-gray-300 rounded-md mb-4"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="flex justify-end gap-4">
          <Button className="bg-gray-200" onClick={onClose}>Cancel</Button>
          <Button className="bg-blue-600 text-white" onClick={onSave}>Save</Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
