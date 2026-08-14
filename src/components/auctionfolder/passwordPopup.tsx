import React, { useState } from 'react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/solid'; // Heroicons import

interface PasswordPopupProps {
  password: string;
  onSubmit: (password: string) => void;
  setPopUp: (value: boolean) => void;
}

const PasswordPopup: React.FC<PasswordPopupProps> = ({ password, onSubmit, setPopUp }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputPassword, setInputPassword] = useState(password);

  const handlePasswordSubmit = () => {
    onSubmit(inputPassword);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <h2 className="text-gray-600 text-lg font-semibold">Vennligst oppgi passord</h2>
        </div>
        <div className="flex items-center justify-between border-2 border-blue-100 rounded-md mb-6 p-2">
          <input
            type={showPassword ? 'text' : 'password'}
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            className="w-full px-2 py-1 text-gray-700 focus:outline-none"
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="ml-2 text-gray-500 hover:text-gray-700 focus:outline-none"
            aria-label="Toggle Password Visibility"
          >
            {showPassword ? (
                <EyeIcon className="h-6 w-6" />
            ) : (
                <EyeSlashIcon className="h-6 w-6" />
            )}
          </button>
        </div>
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setPopUp(false)}
            className="px-4 py-2 bg-[#D0DEEB] text-gray-600 font-medium rounded-lg hover:bg-gray-300"
          >
            Avbrutt
          </button>
          <button
            onClick={handlePasswordSubmit}
            className="px-4 py-2 bg-[#0B5F7C] text-white font-medium rounded-lg hover:bg-teal-700"
          >
            Godkjenn
          </button>
        </div>
      </div>
    </div>
  );
};

export default PasswordPopup;
