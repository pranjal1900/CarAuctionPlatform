"use client";

import SellerView from "@/components/auction-viewer/seller-view";
import api from "@/helpers/axios/axiosInstance";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

export default function Home() {
  const params = useParams();
  const auctionId = params.id;
  const [auction, setAuction] = useState<any>(null); // Initialize with null
  const [loading, setLoading] = useState(true); // Track loading state
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const res = await axios.get(`/api/seller/auction/${auctionId}`);
        setAuction(res.data.auction);
        setIsOwner(res.data.isOwner);
        console.log(res.data);
      } catch (error) {
        console.error("Error fetching auction:", error);
      } finally {
        setLoading(false); // Stop loading when request completes
      }
    };

    fetchAuction();
  }, [auctionId]);

  const handleAcceptBid = async () => {
    try {
      const res = await api.get(
        `/api/seller/auction/${auctionId}/accept-bid`
      );
      alert("Bid accepted successfully");
      setAuction(res.data.auction);
      console.log(res.data);
    } catch (error) {
      console.error("Error accepting bid:", error);
      alert("Failed to accept bid");
    }
  };

  const handleRejectBid = async () => {
    try {
      const res = await api.get(
        `/api/seller/auction/${auctionId}/reject-bid`
      );
      if (!res.data.success) {
        alert("Failed to reject bid");
        return;
      }
      alert("Bid rejected successfully");
    } catch (error) {}
  };

  const handleDelivered = async () => {
    try {
      const res = await api.get(
        `/api/seller/auction/${auctionId}/delivered`
      );
      if (!res.data.success) {
        alert("Failed to deliver car");
        return;
      }
      alert("Car delivered successfully");
      setAuction(res.data.auction);
    } catch (error) {}
  };

  const handlePostAgain = async () => {
    try {
      const res = await api.post(
        `/api/seller/auction/${auctionId}/post-again`
      );
      if (res.data.success) {
        alert("Auction posted successfully");
        setAuction(res.data.auction);
      } else {
        alert("Failed to post auction");
      }
    } catch (error) {}
  };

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
      <SellerView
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
        images={
          auction.images?.length > 0 ? auction.images : ["/white-car.png"]
        }
        pdfUrls={auction.documents}
        auctionStartDate={auction.createdAt}
        auctionDurationDays={parseInt(auction.auctionTime)}
        topBid={auction.topBid}
        description={auction.description}
        auctionId={auction.id}
        bids={auction.bids}
        totalBids={auction.totalBids}
        isOwner={isOwner}
        isBidAccepted={auction.isBidAccepted}
        equipment={auction.equipment}
        onAcceptBid={() => {
          handleAcceptBid();
        }}
        onDelivered={() => {
          handleDelivered();
        }}
        onRejectBid={() => {
          handleRejectBid();
        }}
        onPostAgain={() => {
          handlePostAgain();
        }}
      />
    </div>
  );
}
