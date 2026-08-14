"use client";

import formatIsoDateToReadable from "@/services/dateConverter";
import React from "react";

interface CarAuctionCardProps {
  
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
  topBid: number;
  updatedAt: Date;
}

const Purchase: React.FC<CarAuctionCardProps> = ({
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
  topBid,
  updatedAt
}) => {
 

  return (
    <div
      className={`w-full mx-auto p-4 rounded-lg border-2 border-blue-300 shadow-md flex items-center space-x-4 bg-white`} >
      <div className="w-1/3">
        <img
          src={images[0] || "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg"}
          alt={`${carRegistrationNo} ${model}`}
          className="rounded-lg object-cover h-48 w-full"
        />
      </div>

      <div className="w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between">
            <h2 className="text-xl font-bold text-gray-800">{carRegistrationNo}</h2>
            <div
              className={`bg-blue-300 
               text-blue-500 font-semibold py-1 px-2 rounded-full inline-block`}
            >
              {status}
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

        <div className="flex justify-between items-center ">
          <div className="text-gray-600">
            <span className="font-semibold">Price: </span>
            <span className="font-bold text-gray-800 ml-2">
              {topBid.toLocaleString("no-NO")} kr
            </span>
          </div>
          <div className="text-right">
            <p className="text-gray-600 mt-2">
              Gjentar <span className="font-bold text-gray-800">{formatIsoDateToReadable(updatedAt.toString())}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Purchase;
