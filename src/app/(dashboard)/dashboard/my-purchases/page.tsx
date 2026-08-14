"use client";
import Mybid from "@/components/my-auctions/mybid";
import Purchase from "@/components/my-auctions/purchase";
import api from "@/helpers/axios/axiosInstance";
import { useEffect, useState } from "react";

export default function Home() {
  const [purchases, setPurchases] = useState<any>([]);

  useEffect(() => {
    const f = async () => {
      try {
        const res = await api.get("/api/buyer/purchases");
        console.log(res.data);
        if (res.data.success) {
          setPurchases(res.data.auctions);
        } else {
          alert("An error occurred");
          setPurchases([]);
        }
      } catch (error) {
        alert("An error occurred");
      }
    };
    f();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mt-16 ml-12 w-full">
        <h2 className="text-3xl font-normal tracking-tight font-neulis">
        Kjøpte  <span className="text-primaryred">biler</span>
        </h2>
        </div>
        <div>
        
        <div className="flex flex-col gap-5 w-full justify-center items-center rounded-md m-10">
          { purchases && purchases.length > 0 ? (
            purchases.map((bid: { auction: any }, i: any) => (
              <div key={i} className="w-4/5">
                <Purchase
                        brand={bid.auction.brand}
                        model={bid.auction.model}
                        yearModel={bid.auction.yearModel}
                        gearType={bid.auction.gearType}
                        cylinderVolume={bid.auction.cylinderVolume}
                        fuel={bid.auction.fuel}
                        status={bid.auction.status}
                        color={bid.auction.color}
                        kilometer={bid.auction.kilometer}
                        operatingType={bid.auction.operatingType}
                        effect={bid.auction.effect}
                        carRegistrationNo={bid.auction.carRegistrationNo}
                        city={bid.auction.place}
                        images={bid.auction.images}
                        topBid={bid.auction.topBid}
                        updatedAt={bid.auction.updatedAt}  />
              </div>
            ))
          ) : (
            <div>No purchases found.</div> 
          )}
        </div>
      </div>
    </div>
  );
}
