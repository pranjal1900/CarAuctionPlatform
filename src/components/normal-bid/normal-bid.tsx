"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const NormalBid = ({
  brand,
  gearType,
  auctionId,
  auctionFee,
  topBid,
  model,
  color,
  carRegistrationNo,
  minimumPrice,
}: {
  brand: string;
  gearType: string;
  auctionId: any;
  auctionFee: number;
  topBid: number;
  model: string;
  color: string;
  minimumPrice: number;
  carRegistrationNo: string;
}) => {
  const router = useRouter();
  const [bidAmount, setBidAmount] = useState<number>(minimumPrice); // Start with the base bid amount4
  const [toatalBidAmount, setTotalBidAmount] = useState<number>(bidAmount + auctionFee);
  const [customBid, setCustomBid] = useState<string>("");

  const handleBid = async () => {
    if ((toatalBidAmount <= topBid) || toatalBidAmount === 0 || toatalBidAmount < minimumPrice + auctionFee) {
      console.log("Bid amount:", topBid, toatalBidAmount);
      alert("Bid amount should be greater than the top bid");
      return;
    }
  
    const data = {
      auctionId: auctionId,
      bidAmount: toatalBidAmount, // Include auction fee
    };
  
    try {
      const res = await axios.post("/api/buyer/bid", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (res.data.success) {
        alert("Bid placed successfully");
        router.push("/dashboard/auctions");
      } else {
        alert(res.data.message || "Failed to place bid");
        router.push("/dashboard/auctions");
      }
    } catch (error) {
      console.error(error);
      alert("You cannot bid on your own auction");
    }
  };
  

  const handleCustomBidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Ensure only numbers are entered and it's a positive value
    if (!isNaN(Number(value)) && Number(value) > 0) {
      setCustomBid(value);
      setBidAmount(Number(value)); // Update the bid amount
      setTotalBidAmount(Number(value) + auctionFee); // Update the total bid amount
    } else {
      setCustomBid(""); // Reset if the input is invalid
    }
  };

  return (
    <div className="min-h-screen bg-[#E9E9E9]">
      <h1 className="text-center my-10 text-5xl font-semibold font-neulis text-[#000000]">
        Du er i ferd med å avgi bud på
      </h1>
      <div>
        <h2 className="font-semibold text-black font-roboto text-4xl text-center">
          {brand}
        </h2>
        <p className="text-[#06063E] text-center my-3 font-medium">
          {model} - {gearType} - {color}
        </p>
        <div className="flex justify-center">
          <button className="bg-[#02027819] font-medium rounded-xl text-[#06063E] px-6 py-3 border-2 border-[#06063E] hover:bg-slate-50">
            {carRegistrationNo}
          </button>
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <div className="w-[960px] rounded-md border-y-4">
          <div className="italic border-2 rounded-t-xl border-[#D9D9D9]">
            <h1 className="text-black py-2 bg-[#D9D9D9] px-3">
              Auction id: {auctionId}
            </h1>
          </div>

          {/* Bid Details */}
          <div className="bg-white px-16 flex justify-between pt-6">
            <h3 className="font-roboto text-xl font-medium">Ditt bud</h3>
            <p className="font-medium text-xl">{bidAmount} Kr</p>
          </div>

          <div className="bg-white px-16 flex justify-between pt-3 pb-3">
            <h3 className="font-roboto text-xl font-medium">Auksjonsgebyr</h3>
            <p className="font-medium text-xl">{auctionFee} kr</p>
          </div>

          <div className="bg-white px-16 flex justify-between pt-6 pb-10 border-t-[3px] border-solid border-[#E0E0E0]">
            <h3 className="font-roboto text-xl font-medium">Totalt</h3>
            <p className="font-medium text-xl">
              {toatalBidAmount} kr
            </p>
          </div>

          {/* Increment and Decrement buttons */}
          <div className="flex justify-around my-6">
            <button
              onClick={() =>{ 
                setBidAmount(bidAmount - 1000)
                setTotalBidAmount(toatalBidAmount - 1000)
              }}
              disabled={toatalBidAmount <= topBid }
              className={`py-3 px-6 rounded-lg ${
                bidAmount <= topBid - auctionFee ? "bg-gray-400" : "bg-[#FF003D]"
              } text-white`}
            >
              - 1000 kr
            </button>
            <button
              onClick={() =>{ 
                setBidAmount(bidAmount + 1000)
                setTotalBidAmount(toatalBidAmount + 1000)
              }}
              className="bg-[#FF003D] text-white py-3 px-6 rounded-lg"
            >
              + 1000 kr
            </button>
            <button
              onClick={() =>{ setBidAmount(bidAmount + 2500)
              setTotalBidAmount(toatalBidAmount + 2500)
              }}
              className="bg-[#FF003D] text-white py-3 px-6 rounded-lg"
            >
              + 2500 kr
            </button>
            <button
              onClick={() =>{ setBidAmount(bidAmount + 5000)
              setTotalBidAmount(toatalBidAmount + 5000)
              }}
              className="bg-[#FF003D] text-white py-3 px-6 rounded-lg"
            >
              + 5000 kr
            </button>
          </div>

          {/* Custom bid input */}
          <div className="flex justify-center my-4">
            <input
              type="text"
              value={customBid}
              onChange={handleCustomBidChange}
              placeholder="Enter custom bid amount"
              className="border-2 border-[#FF003D] p-2 rounded-md"
            />
          </div>

          {/* Confirmation Checkbox */}
          <div className="flex justify-center mt-4">
            <input type="checkbox" className="h-6 w-6" />
            <h1 className="mx-4 font-roboto font-medium text-[#FF003D] text-center">
              Vennligst bekreft at du har lest og aksepterer alle opplysninger i
              annonsen med bilder og vedlegg, samt våre vilkår. Dette må kun
              utføres en gang per auksjon.
            </h1>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-around mb-20 mt-10">
            <button
              onClick={handleBid}
              className="text-[#FFFFFF] rounded-sm font-roboto uppercase font-medium py-3 px-12 bg-[#30BC55]"
            >
              BEKREFT
            </button>
            <button
              onClick={() => {
                router.push("/dashboard/auctions");
              }}
              className="text-[#FFFFFF] rounded-sm font-roboto uppercase font-medium py-3 px-12 bg-[#FF003D]"
            >
              AVBRUTT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NormalBid;
