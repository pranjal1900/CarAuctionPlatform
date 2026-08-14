"use client";

import SoldCar from "@/components/sold-auction/sold-car";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";
import Link from "next/link";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const EndOfAuctions = () => {
  const [soldAuctions, setSoldAuctions] = useState<[]>([]);
  const [loading, setLoading] = useState(false);

  // Dummy auction data as fallback
  // const auctionData = [
  //   {
  //     images: ["/white-car.png"], // Dummy image URL
  //     brand: "Porsche",
  //     model: "Cayenne",
  //     kilometer: "67000",
  //     yearModel: "2022",
  //     gearType: "Automatic",
  //     cylinderVolume: "1.2",
  //     fuel: "Diesel",
  //     topBid: "390000", // Example bid in kr
  //     updatedAt: "2024-08-05T13:36:55Z", // ISO Date format
  //   },
  // ];

  useEffect(() => {
    const fetchSoldAuctions = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/seller/sold-auctions");

        const data = res.data;
        if (data.success) {
          setSoldAuctions(data.soldAuctions);
        } else {
          alert("An error occurred");
          setSoldAuctions([])
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setSoldAuctions([])
        alert("An error occurred");
      }
    };
    fetchSoldAuctions();
  }, []);

  if (loading)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );

  return (
    <ScrollArea className="h-full bg-white pl-6 rounded-2xl">
      <div className="flex-1 space-y-10 lg:space-y-20 p-4 md:p-8 pt-6">
        <div className="flex justify-end">
          <Link href="/dashboard/new-auction">
            <Button className="bg-[#FF003D] px-10">Ny auksjon</Button>
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-normal tracking-tight font-neulis">
            Solgte <span className="text-primaryred">biler</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 z-20">
          {soldAuctions &&  soldAuctions.length > 0 ? (
            soldAuctions.map((auction:any, index) => (
              <div key={index}>
                <SoldCar auction={auction.auction} />
              </div>
            ))
          ) : (
            <div className="text-4xl font-bold flex justify-center items-center">
              No sold auctions
            </div>
          )}
        </div>
      </div>
    </ScrollArea>
  );
};

export default EndOfAuctions;
