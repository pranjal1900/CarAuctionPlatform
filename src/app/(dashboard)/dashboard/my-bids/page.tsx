"use client";
import api from "@/helpers/axios/axiosInstance";
import { Key, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";
import Mybid from "@/components/my-auctions/mybid";

export default function Mybids() {
  const [bids, setBids] = useState<any>([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBids = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/buyer/bids");
        setBids(res.data.bids.bids);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchBids();
  }, []);

  

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  console.log("Bids data:", bids); // Debug log

  return (
    <div>
      <div className="flex items-center justify-between mt-16 ml-12">
        <h2 className="text-3xl font-normal tracking-tight font-neulis">
          Mine <span className="text-primaryred">bud</span>
        </h2>
      </div>

      <div className="flex flex-row flex-wrap gap-5 w-full justify-between items-center rounded-md m-10">
        {bids.length > 0 ? (
          bids.map((bid: any, i: Key) => (
            <div key={i}> 
              <Mybid
                initialBid={bid.auction.topBid} // Use bidAmount from bid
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
                auctionStartDate={bid.auction.createdAt}
                auctionDurationDays={bid.auction.auctionTime}
                myBid = {bid.bidAmount}
                onclick={() => router.push(`/dashboard/buyer-live/${bid.auctionId}`)}
              />
            </div>
          ))
        ) : (
          <div>No bids found.</div> // Fallback message if no bids are available
        )}
      </div>
    </div>
  );
}
