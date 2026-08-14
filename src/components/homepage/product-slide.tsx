import React from "react";
import { Separator } from "../ui/separator";
import Image from "next/image";
import { Button } from "../ui/button";

const ProductSlide = (data:any) => {

  const {kilometer, fuel, gearType, status,  model, brand, yearModel, cylinderVolume, bids, topBid, images } = data;
  const totalBids = bids ? bids.length : 0;
  const firstImage = images && images.length > 0 ? images[0] : "/white-car.png";

  return (
    <div className="border border-[#CFCFCF] rounded-lg font-roboto">
      <Image src={firstImage} alt="car1" width={1000} height={250} className="mb-6 h-[150px] 2xl:h-[200px] object-cover" />
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start">
          <h3 className="text-navyblue font-medium text-lg md:text-xl">{brand}</h3>
          <p className="text-[#717171] self-end text-xs md:text-sm">{model}</p>
        </div>
        <Separator className="my-4" />
        <div className="flex justify-between text-[#717171] text-sm md:text-base">
          <p>{kilometer} km</p>
          <p>{yearModel}</p>
          <p>{gearType}</p>
          <p>{cylinderVolume}</p>
          <p>{fuel}</p>
        </div>
        <Separator className="my-4" />
        <div className="flex justify-between text-primaryred text-sm md:text-base">
          <p>Bids</p>
          <p>Status</p>
          <p>Top Bid</p>
        </div>
        <div className="flex justify-between text-navyblue mt-2 text-sm md:text-base">
          <p className="font-medium">{totalBids} Bids</p>
          <Button variant={"outline"} className="border-2">
            {status}
          </Button>
          <p className="font-medium">{topBid}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductSlide;
