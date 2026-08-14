"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";
import api from "@/helpers/axios/axiosInstance";
import formatIsoDateToReadable from "@/services/dateConverter";

const BidHistory = () => {
  const params = useParams();
  const auctionId = params.id;

  const [auction, setAuction] = useState<any>(null); // Initialize with null
  const [loading, setLoading] = useState(false); // Track loading state
  const [bids, setBids] = useState<any[]>([]);

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/api/buyer/auction/${auctionId}`);
        const data = res.data;

        setAuction(data.auction); // Set auction data

        const sortedBids = data.auction.bids.sort((a: any, b: any) => b.bidAmount - a.bidAmount);
        setBids(sortedBids);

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
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Budhistorikk</h2>
      {auction && (
        <div className="bg-white p-6 rounded-lg shadow-lg">
          {/* Auction Info */}
          <div className="flex justify-between items-center mb-4">
            <div className="text-gray-700">
              <p>
                Auksjonsnr: <strong>{auctionId}</strong> -{" "}
                <strong>{auction.brand}</strong> - Auksjonsdato:{" "}
                <strong>{formatIsoDateToReadable(auction.updatedAt)}</strong>
              </p>
              <p>
                Antall budgivere: <strong>{auction.totalBids}</strong> - Antall bud: <strong>{bids.length}</strong>
              </p>
            </div>
            
          </div>

          {/* Bids Table */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-5 bg-gray-100 p-3 text-left text-sm font-medium text-gray-600">
              <div>BudgiverId</div>
              <div>Konto</div>
              <div>Bud</div>
              <div>Klokkeslett</div>
              
            </div>

            {bids && bids.length > 0 ? (
              bids.map((bid, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-5 items-center text-sm p-3 ${
                    index === 0 ? "bg-green-100" : "border-t"
                  }`}
                >
                  {/* Bidder name */}
                  <div>
                    <span className={index === 0 ? "font-bold text-green-600" : ""}>
                      {bid.buyerId}
                    </span>
                  </div>

                  {/* Account Type */}
                  <div>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        bid.accountType === "Private"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {bid.accountType === "Private" ? "Privat" : "Bedrift"}
                    </span>
                  </div>

                  {/* Bid Amount */}
                  <div>{bid.bidAmount} Kr</div>

                  {/* Bid Time */}
                  <div>{formatIsoDateToReadable(bid.bidTime)}</div>

                  
                </div>
              ))
            ) : (
              <div className="p-3 text-gray-500 text-sm">Ingen bud funnet.</div>
            )}
          </div>

          
        </div>
      )}
    </div>
  );
};

export default BidHistory;
