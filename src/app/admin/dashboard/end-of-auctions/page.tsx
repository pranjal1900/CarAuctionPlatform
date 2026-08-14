"use client";

import Bids from "@/components/bids/page";
import CarAuction from "@/components/end-of-auctions/car-auction";
import { InputButton } from "@/components/ui/input-button";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EndOfAuctions = () => {
  const [endOfAuctions, setEndOfAuctions] = useState<any[]>([]);
  const [selectedAuctionId, setSelectedAuctionId] = useState<string | null>(null);
  const [bids, setBids] = useState<any[]>([]);
  const [totalBids, setTotalBids] = useState<number>(0);
  const [showModal, setShowModal] = useState(false);
  const [searchInput, setSearchInput] = useState<string>(""); // State for search input
  const router = useRouter();

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await api.get("/api/admin/auction");
        if (res.data.success) {
          setEndOfAuctions(res.data.auctions);
        } else {
          console.log(res.data);
          alert("Failed to fetch data");
        }
      } catch (error) {
        alert("Failed to fetch data");
      }
    };
    fetchAuctions();
  }, []);

  const onClickHistory = async (id: string) => {
    setSelectedAuctionId(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const onClickDelivered = async (id:string) => {
    
    try {
      const res = await api.post("/api/admin/auction/delivered", { 
        id
      });
      if(res.data.success){
        alert("Auction delivered successfully");
      } else {
        alert("Failed to deliver auction");
      }
    } catch (error) {
      alert("Failed to deliver auction");
    }
  
  };
  
  const onClickNotDelivered = async (id: string) => {
    try {
      const res = await api.post("/api/admin/auction/not-delivered", {
        id
      });
      if(res.data.success){
        alert("Auction not delivered successfully");
      }
      else{
        alert("Failed to deliver auction");
      }
    } catch (error) {
      
    }
  };

  
  const onClickPostAgain = async (id: string) => {
    try {
      const res = await api.post("/api/admin/auction/post-again", {
        id
      });
      if(res.data.success){
        alert("Auction posted again successfully");
      }
      else{
        alert("Failed to post auction again");
      }
    } catch (error) {
      
    }
  };

  // Function to filter auctions based on auctionId or sellerId
  const filteredAuctions = endOfAuctions.filter((auction: any) => {
    return (
      auction.id.toLowerCase().includes(searchInput.toLowerCase()) ||
      auction.sellerId.toLowerCase().includes(searchInput.toLowerCase())
    );
  });

  return (
    <ScrollArea className="h-full bg-white pl-6 m-10 rounded-2xl">
      <div className="flex-1 space-y-10 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight font-neulis">
            Endt <span className="text-primaryred">auksjoner</span>
          </h2>
        </div>

        <div className="">
          <div className="w-full lg:max-w-4xl lg:ml-auto flex flex-col lg:flex-row lg:gap-x-2 items-center gap-y-4 lg:gap-y-0">
            <h4 className="basis-full lg:basis-[50%] text-sm md:text-base lg:text-lg xl:text-xl w-full lg:w-auto">
              <span className="font-bold">Søk etter:</span>Auksjon ID eller Rådgiver
            </h4>
            <div className="w-full lg:w-auto basis-full lg:basis-[50%]">
              <InputButton
                endIcon={Search}
                placeholder="Enter Auction ID or Seller ID"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)} // Update the input value
                className="border-[#EEEEEE] border rounded-3xl py-7 lg:px-6 text-black xl:py-7 pr-0 focus:border-[#EEEEEE]"
              />
            </div>
          </div>

          <div className="space-y-10 mt-10">
            {filteredAuctions.length > 0 ? (
              filteredAuctions.map((data: any, index: number) => (
                <div key={index}>
                  <CarAuction
                    {...data}
                    onClickPostAgain={onClickPostAgain}
                    onClickDelivered={
                      ()=>{
                        onClickDelivered(data.id)
                      }
                    }
                    onClickHistory={() => {
                      router.push(`/admin/dashboard/end-of-auctions/${data.id}/bid-history`);
                    }}
                    onClickNotDelivered={onClickNotDelivered}
                  />

                  {selectedAuctionId === data.id && showModal && (
                    <Modal onClose={closeModal}>
                      <Bids bids={bids} totalBids={totalBids} />
                    </Modal>
                  )}
                </div>
              ))
            ) : (
              <p>No auctions found for the given input.</p>
            )}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

// Modal component to show the bids in a popup
const Modal = ({ onClose, children }: { onClose: () => void; children: React.ReactNode }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Auction Bids</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            ✕
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default EndOfAuctions;
