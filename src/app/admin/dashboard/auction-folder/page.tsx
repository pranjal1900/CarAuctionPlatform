"use client";

import FilterAds from "@/components/advertisement-page/filter";
import AdminAuctionCard from "@/components/auction-list/admin-auction-card";
import AdminAuctionCardforFolderPage from "@/components/auction-list/auctionCardforfolder";
import { InputButton } from "@/components/ui/input-button";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";
import { AuctionApprovalStatus } from "@prisma/client";
import { FolderSearch, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import AuctionSelector from "./components/folderSearch";
import AuctionPopup from "./components/createFolderPopup";
import CreateFolderPopup from "./components/createFolderPopup";

const Advertisements = () => {
  const [auctions, setAuctions] = useState<any[]>([]);
  const [filteredAuctions, setFilteredAuctions] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState<string>("");
  const [auctionFolders, setAuctionFolders] = useState<any[]>([]);

  const [showPopup, setShowPopup] = useState<boolean>(false); // Control popup visibility

  const router = useRouter();

  const handleFolderChange = async (auctionId: string, folderId: string) => {
    const res = await api.post(`/api/admin/auction/change-folder/${auctionId}`, {
      folderId: folderId,
    });

    if (res.data.success) {
      alert("Auction folder changed successfully");
      window.location.reload();
    } else {
      alert("Failed to change auction folder");
    }
  }

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await api.get("/api/admin/auctionfolder");
        const data = res.data;

        if (data.success) {
          setAuctionFolders(data.auctionFolder);
        }
      } catch (error) {
        console.error("Failed to fetch auctions:", error);
      }
    };

    fetchAuctions();
  }, []);

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await api.get("/api/admin/auction");
        const data = res.data;

        if (data.success) {
          setAuctions(data.auctions || []);
          console.log("Auctions fetched:", auctions); // Log the fetched auctions
          setFilteredAuctions(data.auctions || []);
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

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchInput(value);

    const filtered = auctions.filter(
      (auction) =>
        auction.id.toLowerCase().includes(value) ||
        auction.sellerId.toLowerCase().includes(value)
    );

    setFilteredAuctions(filtered);
  };

  const handleFilterChange = (filters: {
    approved: boolean;
    rejected: boolean;
    pending: boolean;
    date?: Date;
  }) => {
    const { approved, rejected, pending, date } = filters;

    const filtered = auctions.filter((auction) => {
      const statusMatches =
        (approved &&
          auction.approvalStatus === AuctionApprovalStatus.APPROVED) ||
        (rejected &&
          auction.approvalStatus === AuctionApprovalStatus.REJECTED) ||
        (pending && auction.approvalStatus === AuctionApprovalStatus.PENDING);

      const dateMatches = date ? new Date(auction.createdAt) >= date : true;

      return approved || rejected || pending
        ? statusMatches && dateMatches
        : true;
    });

    setFilteredAuctions(filtered);
  };

  const handleReviewAuction = async (auctionId: string) => {
    router.push(`/admin/dashboard/review-auction/${auctionId}`);
  };

  const handleStopAuction = async (auctionId: string) => {
    const res = await api.post(`/api/admin/auction/stop-auction/${auctionId}`);

    if (res.data.success) {
      alert("Auction stopped successfully");
      window.location.reload();
    } else {
      alert("Failed to stop auction");
    }
  };

  // Submit button action in popup
  const handleSubmitPopup = () => {
    console.log("Popup form submitted");
    // Handle form submission logic here
    setShowPopup(false); // Close the popup after submission
  };

  // Close the popup without saving
  const handleCancelPopup = () => {
    setShowPopup(false); // Close the popup
  };

  const [searchFolder, setSearchFolder] = useState<string>("");

  const filterAuctionsFolder = (folderId: string) => {
    if (folderId) {
      const filtered = auctions.filter((auction) => {
        return String(auction.auctionFolderId) === String(folderId);
      });
      setFilteredAuctions(filtered);
      console.log("Filtered Auctions: ", filtered); // Debugging
    } else {
      setFilteredAuctions(auctions);
    }
  };
  
  
  // Log filteredAuctions in render to see if it's updated correctly
  console.log("Current Filtered Auctions: ", filteredAuctions);
  
  
  

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  if (error) return <p>{error}</p>;

  return (
    <ScrollArea className="h-full bg-white lg:pl-6 m-10 rounded-2xl">
      <div className="flex-1 space-y-4 lg:space-y-10 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base lg:text-lg xl:text-3xl font-bold tracking-tight font-neulis">
          Opprett lukket <span className="text-primaryred">
            auksjon
            </span>
          </h2>
        </div>

        <div className="">
          <div className="w-full lg:max-w-4xl lg:ml-auto flex flex-col lg:flex-row lg:gap-x-2 items-center gap-y-4 lg:gap-y-0">
            <h4 className="basis-full lg:basis-[50%] text-sm md:text-base lg:text-lg xl:text-xl w-full lg:w-auto">
              <span className="font-bold">Søk etter:</span>{" "}
              <span>Reg nr/ Auksjon ID eller Selger ID</span>
            </h4>
            <div className="w-full lg:w-auto basis-full lg:basis-[50%]">
              <InputButton
                endIcon={Search}
                placeholder="Auksjon ID eller Selger ID"
                value={searchInput}
                onChange={handleSearch}
                className="border-[#EEEEEE] border rounded-3xl py-5 xl:py-7 px-6 text-black pr-0 focus:border-[#EEEEEE]"
              />
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <button
              className="bg-[#376E80] px-4 py-2 text-white font-bold rounded-md flex gap-2 justify-center items-center hover:bg-slate-800"
              onClick={() => {
                setShowPopup(true);
              }}
            >
              Opprett ny{" "}
              <span>
                <img src="/folder.svg" alt="" />
              </span>
            </button>

            <div className="flex flex-col">
              <AuctionSelector searchFolder={(message)=>{
                filterAuctionsFolder(message);
              }}/>
            </div>
            {showPopup && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white w-[90%] h-[95%] max-w-[600px] p-6 rounded-lg">
                  <CreateFolderPopup setShowPopup={setShowPopup} />
                </div>
              </div>
            )}
          </div>

          <FilterAds onFilterChange={handleFilterChange} />

          <div className="space-y-10 mt-10">
            {filteredAuctions.length > 0 ? (
              filteredAuctions.map((auction, index) => (
                <div key={index}>
                  <AdminAuctionCardforFolderPage
                    auctionId={auction.id}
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
                      auction.images?.length > 0
                        ? auction.images
                        : [
                            "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg",
                          ]
                    }
                    auctionStartDate={auction.createdAt}
                    auctionDurationDays={parseInt(auction.auctionTime)}
                    adminName={auction.adminName}
                    approvalStatus={auction.approvalStatus}
                    onClickReviewAuction={() => {
                      handleReviewAuction(auction.id);
                    }}
                    onClickStopAuction={() => {
                      handleStopAuction(auction.id);
                    }}
                    onClickViewAuction={() => {
                      router.push(
                        `/admin/dashboard/review-auction/${auction.id}`
                      );
                    }}
                    auctionFolderId={auction.auctionFolderId}
                    auctionFolderName={auction.auctionFolderName}
                    auctionFolders = {auctionFolders}
                    changeAuctionFolder={(auctionId, folderId) => {
                      handleFolderChange(auctionId, folderId);  
                    }}
                  />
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

export default Advertisements;
