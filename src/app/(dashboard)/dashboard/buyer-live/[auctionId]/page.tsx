"use client";

import Page from "@/components/auction-viewer/page";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

export default function Home() {
  const params = useParams();
  const auctionId = params.auctionId;
  const [auction, setAuction] = useState<any>(null); // Initialize with null
  const [loading, setLoading] = useState(true); // Track loading state

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const res = await axios.get(`/api/buyer/auction/${auctionId}`);
        setAuction(res.data.auction);
        console.log(res.data);
      } catch (error) {
        console.error("Error fetching auction:", error);
      } finally {
        setLoading(false); // Stop loading when request completes
      }
    };

    fetchAuction();
  }, [auctionId]);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  if (!auction) {
    return <div>Error loading auction details</div>; // Handle case when auction is null
  }

  return (
    <div>
      <Page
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
        images={
          auction.images?.length > 0 ? auction.images : ["/white-car.png"]
        }
        auctionStartDate={auction.createdAt}
        auctionDurationDays={parseInt(auction.auctionTime)}
        topBid={auction.topBid}
        description={auction.description}
        auctionId={auction.id}
        bids={auction.bids}
        totalBids={auction.totalBids}
        pdfUrls={auction.documents}
        equipment={auction.equipment}
      />
    </div>
  );
}
