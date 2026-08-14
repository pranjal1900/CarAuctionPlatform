"use client";

import formatIsoDateToReadable from "@/services/dateConverter";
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
  auctionStartDate: string;
  auctionDurationDays: number;
  myBid: number;
  onclick: ()=>void;
}

const Mybid: React.FC<CarAuctionCardProps> = ({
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
  auctionStartDate,
  auctionDurationDays,
  myBid,
  onclick
  
}) => {
  const [highestBid, setHighestBid] = useState(initialBid);
  const [remainingTime, setRemainingTime] = useState("");

  const status1 = myBid >= highestBid ? "DU LEDER" : "OVERBUDT";

  const calculateRemainingTime = () => {
    const startDate = new Date(auctionStartDate).getTime();
    const endDate = startDate + auctionDurationDays * 24 * 60 * 60 * 1000;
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
    }
  };

  useEffect(() => {
    const timer = setInterval(calculateRemainingTime, 1000);
    return () => clearInterval(timer);
  }, [auctionStartDate, auctionDurationDays]);

  return (
    <div
      className={`w-full mx-auto p-4 rounded-lg border-2 ${
        status === "ACTIVE" ? "border-green-500" : "border-red-500"
      } shadow-md flex items-center space-x-4 bg-white`}
    >
      <div className="w-1/3">
        <img
          src={images[0] || "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg"}
          alt={`${carRegistrationNo} ${model}`}
          className="rounded-lg object-cover h-48 w-full"
        />
      </div>

      <div className="w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between  ">
            <h2 className="text-xl font-bold text-gray-800">{carRegistrationNo}</h2>
            <div
              className={`${
                status1 === "DU LEDER" ? "bg-green-200" : "bg-red-200"
              } ${
                status1 === "DU LEDER" ? "text-green-500" : "text-red-600"
              } font-semibold py-1 px-2 rounded inline-block`}
            >
              {status1}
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
              {brand}
            </div>
            <div className="text-gray-600">{city}</div>
          </div>
        </div>
        
        <div className="border-t border-gray-300 my-4"></div>

        <div className="flex justify-between items-center mt-4 gap-16">
          <div className="text-gray-600">
            <span className="font-semibold">Høyeste bud:</span>
            <span className="font-bold text-gray-800 ml-2">
              {highestBid.toLocaleString("no-NO")} kr
            </span>
          </div>
          <div>
            <button className="bg-red-500 p-2 text-white font-bold hover:bg-red-700 rounded " onClick={()=>{
              onclick();
            }}>Increase Bid</button>
          </div>
          <div className="text-right">
            <p className="text-gray-600 mt-2">
              Gjentar <span className="font-bold text-gray-800">{remainingTime}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mybid;
