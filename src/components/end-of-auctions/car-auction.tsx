import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import formatIsoDateToReadable from "@/services/dateConverter";

const CarAuction = ({
  kilometer,
  brand,
  images,
  model,
  gearType,
  cylinderVolume,
  yearModel,
  fuel,
  status,
  createdAt,
  carRegistrationNo,
  color,
  topBid,
  effect,
  operatingType,
  city,
  adminName,
  isDelivered,
  onClickHistory,
  onClickDelivered,
  onClickNotDelivered,
  onClickPostAgain,
  sellerId,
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
  color: string;
  carRegistrationNo: string;
  topBid: number;
  operatingType: string;
  effect: string;
  city: string;
  adminName: string;
  isDelivered: boolean;
  onClickHistory: () => void;
  onClickDelivered: () => void;
  onClickNotDelivered: () => void;
  onClickPostAgain: () => void;
  sellerId: string;
}) => {

  return (
    <div className="flex border-2 border-[#FF003D] rounded">
      <div className="flex justify-center items-center px-5">
        <Image
          className=""
          src={images[0]}
          width={300}
          height={200}
          alt="Toyota Car"
          />
        </div>
      <div className="basis-[80%] p-3 flex justify-between">
        <div className="space-y-6 basis-[90%]">
          {/* Upper Div */}
          <div className="flex justify-between">
            <div>
              <h3 className="text-2xl text-[#06063E] font-medium">
                {carRegistrationNo}
              </h3>
              <p className="text-sm text-[#06063E]">
                {color} - {gearType} - {fuel}
              </p>
            </div>
            <div className="">
              <p className="text-primaryred text-xs">Vinnerbudet</p>
              <p className="text-base font-medium">{topBid} kr</p>
            </div>
            <div className="">
              <p className="text-primaryred text-xs">Status</p>
              <p className="text-base font-medium">{status}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div className="flex gap-x-2 text-[#717171] text-[14px]">
              <p>{kilometer}</p>
              <p>{yearModel}</p>
              <p>{effect}</p>
              <p>{operatingType}</p>
              <p>{fuel}</p>
              <p>{cylinderVolume}</p>
              <p>{model}</p>
            </div>
            <p className="font-roboto text-base font-medium">
              {formatIsoDateToReadable(createdAt)}
            </p>
          </div>
          <div className="flex justify-between mr-5">
            <div className="space-x-4 mr-4">
              <Button className="px-6 rounded-full border border-[#06063E] bg-[#020278] bg-opacity-10 h-auto text-navyblue ml-4">
                {brand}
              </Button>
              <span className="font-roboto text-sm text-navyblue">{city}</span>
              <div className="flex flex-col gap-2 mt-2 ">
                <p className="text-[#717171]">Rådgiver: {adminName}</p>
                <p className="text-[#717171]">Seller id: {sellerId}</p>
              </div>
            </div>
            
          </div>
        </div>
        <div className="px-6 py-4 basis-[10%] flex flex-col gap-y-4 text-white">
          
          <button className="bg-[#FF003D] px-10 py-2 rounded-lg h-auto w-auto " onClick={onClickHistory}>
            Budhistorikk
          </button>
          {isDelivered ? (
              <div>
                <button onClick={onClickDelivered} className="bg-[#FF003D] px-10 py-2 rounded-lg h-auto w-auto ">
                  Merk som  utlevert
                </button>
              </div>
          ):(
            <div>
              <button onClick={onClickNotDelivered} className="bg-[#32ADE6] px-10 py-2 rounded-lg h-auto w-auto ">
                  Merk som ikke utlevert
                </button>
            </div>
          )}
          
          <div className="flex gap-x-4 text-white font-semibold">
              <button className="bg-[#000000] px-10 py-2 rounded-lg h-auto w-auto " onClick={onClickPostAgain}>
              Legg ut på nytt
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CarAuction;
