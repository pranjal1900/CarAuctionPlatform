"use client";

import AdminAuctionView from "@/components/auction-viewer/auction-admin";
// import Page from "@/components/auction-viewer/page";
import api from "@/helpers/axios/axiosInstance";
import { AuctionApprovalStatus } from "@prisma/client";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

export default function Home() {
  const params = useParams();
  const auctionId = params.id;
  const router = useRouter();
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

  const handleAuctionApproval = async () => {
    try {
      const res = await api.post(
        `/api/admin/auction/review-auction/${auctionId}`,
        {
          approvalStatus: AuctionApprovalStatus.APPROVED,
        }
      );
      console.log(res.data);
      setAuction(res.data.auction);
      alert("Auction approved successfully");
      // router.push("/admin/dashboard/advertisements");
    } catch (error) {
      console.error("Error approving auction:", error);
    }
  };

  const handleAuctionRejection = async (message) => {
    try {
      const res = await api.post(
        `/api/admin/auction/review-auction/${auctionId}`,
        {
          approvalStatus: AuctionApprovalStatus.REJECTED,
          message
        }
      );
      console.log(res.data);
      console.log("Auction rejected successfully", message);
      setAuction(res.data.auction);
      alert("Auction rejected successfully");
      // router.push("/admin/dashboard/advertisements");
    } catch (error) {
      console.error("Error approving auction:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  if (!auction) {
    return <div>Error loading auction details</div>; // Handle case when auction is null
  }

  return (
    <div className="zoom-90">
      <AdminAuctionView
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
        auctionStartDate={auction.createdAt}
        auctionDurationDays={parseInt(auction.auctionTime)}
        topBid={auction.topBid}
        description={auction.description}
        auctionId={auction.id}
        bids={auction.bids}
        totalBids={auction.totalBids}
        pdfUrls={auction.documents}
        equipment={auction.equipment}
        approveAuction={() => {
          handleAuctionApproval();
        }}
        rejectAuction={(message) => {
          handleAuctionRejection(message);
        }}
        sellerDetails={auction.sellerDetails}
        auctionData = {auction}
      />
    </div>
  );
}
