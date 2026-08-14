"use client";
import NormalBid from "@/components/normal-bid/normal-bid";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Page = () => {
  const params = useParams();
  const id = params.auctionId;
  const [auction, setAuction] = useState<any>(null); // Initialize with null
  const [loading, setLoading] = useState(true); // Track loading state
  const [auctionFee, setAuctionFee] = useState(5000);

  useEffect(() => {
    const fetchAuction = async () => {
      console.log("fetching auction");
      try {
        const res = await axios.get(`/api/buyer/auction/${id}`);
        setAuction(res.data.auction);
        setAuctionFee(res.data.auctionFee);
        console.log(res.data);
      } catch (error) {
        console.error("Error fetching auction:", error);
      } finally {
        console.log("fetching auction done");
        setLoading(false); // Stop loading when request completes
      }
    };

    fetchAuction();
  }, []);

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
      <NormalBid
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

export default Page;
