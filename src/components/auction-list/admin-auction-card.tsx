"use client"; // Ensure client-side rendering in Next.js

import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import flag from "./flag.webp";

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
  adminName: string;
  approvalStatus: string;
  onClickViewAuction: () => void;
  onClickStopAuction: () => void;
  onClickReviewAuction: () => void;
  auctionId: string;
}

const LicensePlate = ({ carRegistrationNo, city }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        {/* License Plate Design */}
        <div className="flex items-center border-2 border-blue-800 rounded-lg overflow-hidden">
          {/* Flag Section */}
          <div className="bg-blue-700 flex flex-col items-center justify-center px-1 py-1">
            <div className="bg-red-500 w-3 h-2 mb-1 relative">
              <div className="absolute inset-0 bg-red-500"></div> {/* Placeholder for flag */}
            </div>
            <span className="text-white text-sm font-bold">N</span>
          </div>

          {/* License Number */}
          <div className="bg-gray-200 flex justify-center items-center px-4 py-1">
            <span className="text-lg font-bold text-blue-900">{carRegistrationNo}</span>
          </div>
        </div>

        <div className="text-gray-600 text-sm font-medium">{city}</div>
      </div>
    </div>
  );
};


const AdminAuctionCard: React.FC<CarAuctionCardProps> = ({
  initialBid,
  auctionId,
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
  auctionDurationDays,
  adminName,
  approvalStatus,
  onClickViewAuction,
  onClickStopAuction,
  onClickReviewAuction,
}) => {
  const [highestBid, setHighestBid] = useState(initialBid);
  const [remainingTime, setRemainingTime] = useState("");

  const handleBidIncrease = (amount: number) => {
    setHighestBid(highestBid + amount);
  };

  const router = useRouter();

  // Function to calculate the remaining time
  const calculateRemainingTime = () => {
    const startDate = new Date(auctionStartDate).getTime();
    const endDate = startDate + auctionDurationDays * 24 * 60 * 60 * 1000; // Add auction duration in ms
    const now = new Date().getTime();
    const timeLeft = endDate - now;

    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      setRemainingTime(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    } else {
      setRemainingTime("Auction Ended");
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
      className={`rounded-lg border-2 ${
        status === "ACTIVE" ? "border-green-500" : "border-red-500"
      } shadow-md flex items-stretch w-full h-64`}
    >
      {/* Left Image */}
      <div className="w-1/4 h-full rounded-lg overflow-hidden flex items-center">
        <img
          src={
            images[0] ||
            "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg"
          }
          alt={`${brand} ${model}`}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex-grow py-2 px-2 rounded-lg bg-white h-full flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-[#06063E]">
              {brand} {model}
            </h2>
            <div
              className={`${
                status === "ACTIVE" ? "bg-green-200" : "bg-red-200"
              } ${
                status === "ACTIVE" ? "text-green-500" : "text-red-600"
              } font-semibold p-2 rounded-md inline-block`}
            >
              {approvalStatus === "APPROVED" ? "GODKJENT" : "IKKE GODKJENT"}
            </div>
          </div>

          <p className="text-[#06063E] font-bold">
            {color} - {gearType} - {fuel}
          </p>
          <p className="text-[#717171]">
            {kilometer} km • {yearModel} • {cylinderVolume} L • {fuel}
          </p>
              
              <div className="mt-2">
                <LicensePlate carRegistrationNo={carRegistrationNo} city={city} />
              </div>

        </div>

        <div className=" flex justify-between items-center text-sm bg-white border border-gray-300 rounded-lg p-4 shadow-md">
          <div className="text-gray-800 font-bold ">Rådgiver: {adminName}</div>

          <div>
            {approvalStatus !== "APPROVED" ? (
              <button
                className="bg-[#FF003D] text-white text-sm font-bold py-2 px-4 rounded-lg transition duration-200 hover:bg-red-600"
                onClick={onClickReviewAuction}
              >
                GJENNOMGÅ ANNONSEN PÅ NYTT
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  className="bg-[#FF003D] text-white font-bold py-2 px-4 rounded-lg transition duration-200 hover:bg-red-600"
                  onClick={onClickStopAuction}
                >
                  Stopp auksjon
                </button>
                <button
                  className="bg-[#FF003D] text-white font-bold py-2 px-4 rounded-lg transition duration-200 hover:bg-red-600"
                  onClick={onClickViewAuction}
                >
                  Vis auksjon
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end items-center gap-6 text-sm">
            <div className="text-gray-800 flex flex-col items-center">
              <span className="font-semibold">Høyeste bud</span>
              <span className="font-bold text-sm ml-2">
                {highestBid.toLocaleString("no-NO")} kr
              </span>
            </div>

            <div className="text-gray-800 flex flex-col items-center">
              <span className="font-semibold text-center text-sm">Status</span>
              <span
                className={`font-bold text-sm ml-2 ${
                  status === "APPROVED" ? "text-green-600" : "text-red-800"
                }`}
              >
                {status}
              </span>
            </div>

            <div className="text-center text-gray-800 flex flex-col items-center">
              <p className="font-semibold text-sm">Gjestar</p>
              <span className="font-bold text-sm">{remainingTime}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuctionCard;
