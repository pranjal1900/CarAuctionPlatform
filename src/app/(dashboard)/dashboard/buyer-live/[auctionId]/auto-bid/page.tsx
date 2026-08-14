"use client";
import AutoBid from "@/components/auto-bid-page/auto-bid";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const AutoBidPage = () => {
  const params = useParams();
  const id = params.auctionId;
  const [auction, setAuction] = useState<any>(null); // Initialize with null
  const [loading, setLoading] = useState(true); // Track loading state
  const [auctionFee, setAuctionFee] = useState(5000);

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const res = await axios.get(`/api/buyer/auction/${id}`);
        setAuction(res.data.auction);
        setAuctionFee(res.data.auctionFee);
        console.log(res.data);
      } catch (error) {
        console.error("Error fetching auction:", error);
      } finally {
        setLoading(false); // Stop loading when request completes
      }
    };

    fetchAuction();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  if (!auction) {
    return <div>Error loading auction details</div>;
  }

  return (
    <div>
      <AutoBid
        minimumPrice={auction.minimumPrice}
        auctionId={id}
        brand={auction.brand}
        model={auction.model}
        color={auction.color}
        carRegistrationNo={auction.carRegistrationNo}
        gearType={auction.gearType}
        topBid={auction.topBid}
        auctionFee={auctionFee}
      />
    </div>
  );
};

export default AutoBidPage;
