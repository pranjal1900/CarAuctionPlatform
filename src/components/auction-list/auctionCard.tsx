"use client"; // Ensure client-side rendering in Next.js

import { set } from "date-fns";
import React, { useState, useEffect } from "react";

interface CarAuctionCardProps {
  initialBid: number;
  brand: string;
  model: string;
  yearModel: string;
  gearType: string;
  cylinderVolume: string;
  fuel: string;
  status: string;
  color: string;
  kilometer: string;
  operatingType: string;
  effect: string;
  carRegistrationNo: string;
  city: string;
  images: string[];
  auctionStartDate: string; // New prop: start date of the auction in ISO format
  auctionDurationDays: number; // New prop: total duration of auction in days
}

const CarAuctionCard: React.FC<CarAuctionCardProps> = ({
  initialBid,
  brand,
  model,
  yearModel,
  gearType,
  cylinderVolume,
  fuel,
  color,
  kilometer,
  operatingType,
  effect,
  carRegistrationNo,
  images,
  city,
  status,
  auctionStartDate, // Auction start date passed as ISO string
  auctionDurationDays, // Total auction duration in days
}) => {
  const [highestBid, setHighestBid] = useState(initialBid);
  const [auctionStatus, setAuctionStatus] = useState(status);
  
  const handleBidIncrease = (amount: number) => {
    setHighestBid(highestBid + amount);
  };
  
  const [remainingTime, setRemainingTime] = useState("");
  // Function to calculate the remaining time
  const calculateRemainingTime = () => {
    const startDate = new Date(auctionStartDate).getTime();
    const endDate = startDate + auctionDurationDays * 24 * 60 * 60 * 1000; // Add auction duration in ms
    const now = new Date().getTime();
    const timeLeft = endDate - now;

    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      setRemainingTime(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    } else {
      setRemainingTime("Auction Ended");
      setAuctionStatus("ENDED");
    }
  };

  // Update remaining time every second
  useEffect(() => {
    const timer = setInterval(() => {
      calculateRemainingTime();
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={`max-w-7xl mx-auto p-4 rounded-lg border-2 ${
        auctionStatus === "ACTIVE" ? "border-green-500" : "border-red-500"
      } shadow-md flex items-center space-x-4 bg-white`}
    >
      <div className="w-1/3">
        <img
          src={ images[0] || "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg" } // Default image if no images are provided
          alt={`${brand} ${model}`}
          className="rounded-lg object-cover h-48 w-full"
        />
      </div>

      <div className="w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between">
            <h2 className="text-xl font-bold text-gray-800">{brand}</h2>
            <div
              className={`${
                auctionStatus === "ACTIVE" ? "bg-green-200" : "bg-red-200"
              } ${
                auctionStatus === "ACTIVE" ? "text-green-500" : "text-red-600"
              }  font-semibold py-1 px-2 rounded-full inline-block`}
            >
              {auctionStatus}
            </div>
          </div>
          <p className="text-gray-600">
            {model} - {gearType} - {color}
          </p>
          <p className="text-gray-600">
            {kilometer} • {yearModel} • {operatingType} • {cylinderVolume} • {fuel} • {effect}
          </p>
        </div>

        <div className="flex items-center space-x-4 mt-4">
          <div className="flex items-center space-x-2">
            <div className="border border-gray-400 py-2 px-4 rounded-md text-lg font-bold">
              {carRegistrationNo}
            </div>
            <div className="text-gray-600">{city}</div>
          </div>

          
        </div>
        

        <div className="flex justify-between items-center mt-4">
          <div className="text-gray-600">
            <span className="font-semibold">Highest Bid</span>
            <span className="font-bold text-gray-800 ml-2">
              {highestBid.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
          </div>

          {/* <div className="flex space-x-2">
            <button
              className="bg-red-500 text-white py-2 px-2 rounded-md"
              onClick={() => handleBidIncrease(1000)}
            >
              +1000
            </button>
            <button
              className="bg-red-500 text-white py-2 px-2 rounded-md"
              onClick={() => handleBidIncrease(2500)}
            >
              +2500
            </button>
            <button
              className="bg-red-500 text-white py-2 px-2 rounded-md"
              onClick={() => handleBidIncrease(5000)}
            >
              +5000
            </button>
          </div> */}

          <div className="text-right">
            <p className="text-gray-600 mt-2">
              Ends in <span className="font-bold text-gray-800">
                {status === "AWAITING_APPROVAL" ? "Not Approved" : remainingTime}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarAuctionCard;
