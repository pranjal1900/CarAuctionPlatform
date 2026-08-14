import React, { useEffect, useState } from "react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import { Button } from "../ui/button";

const Auction = ({
  kilometer,
  images,
  brand,
  model,
  gearType,
  cylinderVolume,
  yearModel,
  fuel,
  status,
  totalBids,
  createdAt,
  auctionTime,
  carRegistrationNo,
}: {
  kilometer: string;
  images: string[];
  brand: string;
  model: string;
  gearType: string;
  cylinderVolume: string;
  yearModel: string;
  fuel: string;
  status: string;
  totalBids: number;
  createdAt: string;
  auctionTime: string;
  carRegistrationNo: string;
}) => {
  const [remainingTime, setRemainingTime] = useState("");
  // Function to calculate the remaining time
  const days = parseInt(auctionTime);
  const calculateRemainingTime = () => {
    const startDate = new Date(createdAt).getTime();
    const endDate = startDate + days * 24 * 60 * 60 * 1000; // Add auction duration in ms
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
    <div className="border border-[#CFCFCF] rounded-lg font-roboto w-full max-w-[400px] mx-auto">

    <div className="">
      <div className="p-4">
        <Image
          src={images[0] || "/white-car.png"}
          alt={brand}
          width={900}
          height={250}
          className="mb-6 h-48 rounded-t-lg"
        />
      </div>
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start">
          <h3 className="text-navyblue font-medium text-lg md:text-xl">
            {carRegistrationNo}
          </h3>
          <p className="text-[#717171] self-end text-xs md:text-sm">
            {model}
          </p>
        </div>
        <Separator className="my-4" />
        <div className="flex justify-between text-[#717171] text-sm md:text-base">
          <p>{kilometer}</p>
          <p>{yearModel}</p>
          <p>{gearType}</p>
          <p>{cylinderVolume}</p>
          <p>{fuel}</p>
        </div>
        <Separator className="my-4" />
        <div className="flex justify-between text-primaryred text-sm md:text-base gap-4">
          <p>Bud</p>
          <p>Status</p>
          <p>Avsluttes om:</p>
        </div>
        <div className="flex justify-between items-center text-navyblue mt-2 text-sm md:text-base">
          <p className="font-medium">{totalBids} Bud</p>
          <div className="flex justify-center  ">
            <Button variant={"outline"} className="w-auto ">
              <div className="text-xs">
              {status}
              </div>
            </Button>
          </div>
          <p className="text-sm">
            {status === "AWAITING_APPROVAL" ?  "Not Approved" : remainingTime }</p>
        </div>
      </div>
    </div>
  </div>
  
  );
};

export default Auction;
