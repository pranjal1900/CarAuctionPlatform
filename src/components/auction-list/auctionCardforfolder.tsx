"use client";

import { useRouter } from "next/navigation";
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
  adminName: string;
  approvalStatus: string;
  onClickViewAuction: () => void;
  onClickStopAuction: () => void;
  onClickReviewAuction: () => void;
  auctionId: string;
  auctionFolderId: string;
  auctionFolderName: string;
  auctionFolders: any[];
  changeAuctionFolder: (auctionId: string, folderId: string) => void;
}

const AdminAuctionCardforFolderPage: React.FC<CarAuctionCardProps> = ({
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
  auctionStartDate,
  auctionDurationDays,
  adminName,
  approvalStatus,
  onClickViewAuction,
  onClickStopAuction,
  onClickReviewAuction,
  auctionFolderId,
  auctionFolderName,
  auctionFolders,
  changeAuctionFolder,
}) => {
  const [highestBid, setHighestBid] = useState(initialBid);
  const [remainingTime, setRemainingTime] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState(auctionFolderId);

  const router = useRouter();

  // Function to calculate the remaining time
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

  // Update remaining time every second
  useEffect(() => {
    const timer = setInterval(() => {
      calculateRemainingTime();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleFolderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedFolderId(e.target.value);
  };

  const handleConfirm = () => {
    console.log("Selected Folder ID:", selectedFolderId);
    changeAuctionFolder(auctionId, selectedFolderId);
  };

  return (
    <div
      className={`max-w-7xl mx-auto p-4 rounded-lg border-2 ${
        status === "PENDING" ? "border-green-500" : "border-red-500"
      } shadow-md flex items-center space-x-4 bg-white w-full`}
    >
      <div className="w-1/3">
        <img
          src={
            images[0] ||
            "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg"
          }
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
                status === "APPROVED" ? "bg-green-200" : "bg-red-200"
              } ${
                status === "APPROVED" ? "text-green-500" : "text-red-600"
              } font-semibold p-2 rounded-md inline-block`}
            >
              {approvalStatus}
            </div>
          </div>
          <p className="text-gray-600">
            {model} - {gearType} - {color}
          </p>
          <p className="text-gray-600">
            {kilometer} • {yearModel} • {cylinderVolume} • {fuel} • {effect}
          </p>
        </div>

        <div className="flex justify-between mt-4">
          <div className="flex items-center space-x-2">
            <div className="border border-gray-400 py-2 px-4 rounded-md text-lg font-bold">
              {carRegistrationNo}
            </div>
            <div className="text-gray-600">{city}</div>
          </div>

          <div className="w-full">
            <div className="relative flex justify-end">
              <select
                className="w-2/5 border rounded-lg p-2 text-black bg-white"
                value={selectedFolderId}
                onChange={handleFolderChange}
              >
                <option value={auctionFolderId}>{auctionFolderName}</option>
                {auctionFolders
                  .filter((folder) => folder.id !== auctionFolderId)
                  .map((folder) => (
                    <option key={folder.id} value={folder.id}>
                      {folder.folderName}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex justify-end w-full space-x-2 mt-2">
              <button
                onClick={handleConfirm}
                className="bg-[#376E80] hover:bg-slate-800 text-white p-2 rounded-md flex items-center"
              >
                Change Folder
              </button>
            </div>
          </div>
        </div>

        <div className="border-b border-gray-300 m-4"></div>

        <div className="flex justify-between items-center gap-4">
          <div className="text-gray-600 font-bold flex justify-center items-center">
            Rådgiver: {adminName}
          </div>

          

          <div className="flex justify-end items-center gap-5">
            <div className="text-gray-600 flex flex-col">
              <span className="font-semibold ">Høyeste bud</span>
              <span className="font-bold text-gray-800 ml-2">
                {highestBid.toLocaleString("no-NO")} kr
              </span>
            </div>

            <div className="text-gray-600 flex flex-col">
              <span className="font-semibold text-center">Status</span>
              <span className="font-bold text-red-800 ml-2">{status}</span>
            </div>

            <div className="text-center text-gray-600 flex flex-col">
              <p className="text-gray-600 font-semibold">
                Gjestar
                <div>
                  <span className="font-bold text-gray-800">
                    {remainingTime}
                  </span>
                </div>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuctionCardforFolderPage;
