"use client";

import CarAuctionCard from "@/components/auction-list/auctionCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Using next/router for navigation
import ClipLoader from "react-spinners/ClipLoader";
import api from "@/helpers/axios/axiosInstance";
import UserHistoryCard from "./comp";

const MyAuctions = () => {
  const [auctions, setAuctions] = useState<any[]>([]); // Store auctions in state
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter(); // Initialize useRouter hook for navigation

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const id = localStorage.getItem("folderId");

        if(!id){
          setError("Folder not found");
          setLoading(false);
          router.push("/dashboard/active-auctions");
          return;
        }


        const res = await api.post("/api/buyer/auctionfolder", {
          id,
        }); 

        if (res.status === 401) {
          setError("Unauthorized access, invalid token");
          setLoading(false);
          return;
        }

        const data = await res.data;

        if (data.success) {
          setAuctions(data.auctions || []);
        } else {
          setError(data.error || "Failed to fetch auctions");
        }
      } catch (error) {
        console.error(error);
        setError("An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchAuctions();
  }, []);

  const handleCardClick = (auctionId: string) => {
    // Navigate to the auction details page
    router.push(`/dashboard/buyer-live/${auctionId}`);
  };

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }
  if (error) return <p>{error}</p>;

  return (
    <ScrollArea className="h-full bg-white pl-6 rounded-2xl">
      <div className="flex-1 space-y-20 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-normal tracking-tight font-neulis">
            Alle biler -{" "}
            <span className="text-primaryred">{auctions.length} biler</span>
          </h2>
        </div>
        <div className="w-full">
          <div className="flex flex-col gap-6 justify-center">
            {auctions.length > 0 ? (
              auctions.map((auction, index) => (
                <div key={index} onClick={() => handleCardClick(auction.id)}>
                  <UserHistoryCard
                    brand={auction.brand}
                    model={auction.model}
                    gearType={auction.gearType}
                    color={auction.color}
                    kilometer={auction.kilometer}
                    yearModel={auction.yearModel}
                    operatingType={auction.operatingType}
                    cylinderVolume={auction.cylinderVolume}
                    fuel={auction.fuel}
                    effect={auction.effect}
                    carRegistrationNo={auction.carRegistrationNo}
                    city={auction.place}
                    status={auction.status}
                    initialBid={auction.topBid}
                    images={auction.images?.length > 0
                      ? auction.images
                      : ["/white-car.png"]}
                    auctionStartDate={auction.createdAt}
                    auctionDurationDays={parseInt(auction.auctionTime)} 
                    adminName={""} approvalStatus={""} userBid={0} auctionId={""}                  />
                </div>
              ))
            ) : (
              <p>No auctions available</p>
            )}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default MyAuctions;
