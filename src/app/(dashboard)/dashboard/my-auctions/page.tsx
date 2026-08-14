"use client";

import { isAyuctionOpen } from "@/actions/admin/auction/action";
import SellerAuctions from "@/components/my-auctions/sellerAuctions";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const MyAuctions = () => {
  const [auctions, setAuctions] = useState<any[]>([]); // Store auctions in state
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [auctionOpen, setAuctionOpen ] = useState<boolean>(false); 
  const [auctionClose , setAuctionClose] = useState<string>("");

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await fetch("/api/seller/auction", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            credentials: "include",
          },
        });

        const isAuctionOpen = await isAyuctionOpen();
        console.log(isAuctionOpen); 
        setAuctionOpen(isAuctionOpen.isAuctionOpen);
        setAuctionClose(isAuctionOpen.message);

        const data = await res.json();
        if (data.success) {
          setAuctions(data.auctions.auctions);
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

  // Handle button click
  const handleNewAuctionClick = () => {
    if (!auctionOpen) {
      alert(auctionClose || "Auction is closed");
    }
  };

  if (loading) return (
    <div className="w-full h-full flex justify-center items-center">
      <ClipLoader color="#FF003D" loading={loading} size={150} />
    </div>
  );

  if (error) return <p>{error}</p>;

  return (
    <ScrollArea className="h-full bg-white pl-6 rounded-2xl">
      <div className="flex-1 space-y-20 p-4 md:p-8 pt-6">
        <div className="flex justify-end">
          {auctionOpen ? (
            <Link href="/dashboard/new-auction">
              <Button className="bg-[#FF003D] px-10">Ny auksjon</Button>
            </Link>
          ) : (
            <Button 
              className="bg-[#FF003D] px-10" 
              onClick={handleNewAuctionClick}
            >
              Ny auksjon
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-normal tracking-tight font-neulis">
            Mine <span className="text-primaryred">auksjoner</span>
          </h2>
        </div>
          <div>
            <SellerAuctions data={auctions} />
          </div>
      </div>
    </ScrollArea>
  );
};

export default MyAuctions;
