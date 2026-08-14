import React from "react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import formatIsoDateToReadable from "@/services/dateConverter";

const SoldCar = ({ auction }: any) => {
  return (
    <div className="border border-[#CFCFCF] rounded-lg font-roboto shadow-lg p-4 max-w-xs">
      <div className="relative w-full h-48">
        <Image
          src={auction.images[0]} // Replace with the actual image path
          alt="Car"
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center">
          <h3 className="text-navyblue font-semibold text-lg">{auction.carRegistrationNo}</h3>
          <p className="text-[#717171] text-sm">{auction.model}</p>
        </div>

        <div className="flex justify-between text-sm text-[#717171] mt-2">
          <p>{auction.kilometer} km</p>
          <p>{auction.yearModel}</p>
          <p>{auction.gearType}</p>
          <p>{auction.cylinderVolume}L</p>
          <p>{auction.fuel}</p>
        </div>

        <Separator className="my-2" />

        <div className="flex justify-between items-center text-sm mt-2">
          <p className="text-primaryred font-semibold">SOLGT</p>
          <p className="text-[#717171] text-base">{auction.topBid} kr</p>
        </div>

        <div className="flex justify-between items-center text-sm mt-2">
          <p className="text-primaryred">Utlevert</p>
          <p className="text-[#717171]">
            {formatIsoDateToReadable(auction.updatedAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SoldCar;
