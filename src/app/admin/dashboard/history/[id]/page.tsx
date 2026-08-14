"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";
import api from "@/helpers/axios/axiosInstance";
import UserHistoryCard from "./comp";
import { InputButton } from "@/components/ui/input-button";
import FilterAds from "@/components/advertisement-page/filter";
import { Search } from "lucide-react";

const BidHistory = () => {
  const params = useParams();
  const email = params.id;

  const [loading, setLoading] = useState(false);
  const [bids, setBids] = useState<any[]>([]);
  const [userdetails, setUserDetails] = useState<any>({});
  const [searchInput, setSearchInput] = useState(""); // Added search state
  const [filters, setFilters] = useState({
    city: "",
    approved: false,
    rejected: false,
    pending: false,
    date: undefined
  }); // Added filters state
  const [filteredBids, setFilteredBids] = useState<any[]>([]); // State to store filtered bids

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/api/admin/bidhistory/${email}`);
        const data = res.data;
        setUserDetails(data.user);
        const sortedBids = data.user.bids.sort(
          (a: any, b: any) => b.bidAmount - a.bidAmount
        );
        setBids(sortedBids);
        setFilteredBids(sortedBids); // Initially set filtered bids to all bids
      } catch (error) {
        console.error("Error fetching auction:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAuction();
  }, [email]);

  // Handle Filter Change
  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  // Apply Filters to bids based on search input and filter criteria
  const applyFilters = (newFilters: any) => {
    let filtered = [...bids];

    // If search input exists, filter by Auction ID or Seller ID
    if (searchInput) {
      filtered = filtered.filter(
        (bid) =>
          bid.auction.id.includes(searchInput) || // Filtering by Auction ID
          bid.auction.sellerId?.includes(searchInput) // Filtering by Seller ID if exists
      );
    }

    // Apply status filters (approved, rejected, pending)
    const statusMatches = (bid: any) =>
      (newFilters.approved && bid.auction.approvalStatus === "APPROVED") ||
      (newFilters.rejected && bid.auction.approvalStatus === "REJECTED") ||
      (newFilters.pending && bid.auction.approvalStatus === "PENDING");

    if (newFilters.approved || newFilters.rejected || newFilters.pending) {
      filtered = filtered.filter(statusMatches);
    }

    // Apply date filter
    if (newFilters.date) {
      filtered = filtered.filter(
        (bid) => new Date(bid.auction.createdAt) >= newFilters.date
      );
    }

    // Apply city filter (if exists)
    if (newFilters.city) {
      filtered = filtered.filter((bid) => bid.auction.place === newFilters.city);
    }

    setFilteredBids(filtered); // Set the filtered bids
  };

  // Handle Search Change
  const handleSearch = (e: any) => {
    setSearchInput(e.target.value);
    applyFilters(filters); // Reapply filters when search input changes
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center mt-6">
      <div className="w-6/7 max-w-7xl h-auto rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="font-bold text-2xl text-primaryred mb-6">Budhistorikk</h1>
        <h2>{userdetails && userdetails.type === "business-user" ? (
          <div>
            Aktiv Bilformidling AS - Org nr. {userdetails.organizationNo}
          </div>
        ):(null)}</h2>

        {/* Search and Filter UI */}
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

        {/* Filter Component */}
        <FilterAds onFilterChange={handleFilterChange} />

        {/* User Details */}
        {userdetails && (
          <div className="text-lg flex justify-center font-bold gap-4 p-2 mt-4">
            <h2 className="flex justify-center items-center gap-2">
              UserID: <span>{userdetails.id}</span>
            </h2>
            <h2 className="flex justify-center items-center gap-2">
              Name: <span>{userdetails.name}</span>
            </h2>
            <h2 className="flex justify-center items-center gap-2">
              Email: <span>{userdetails.email}</span>
            </h2>
            <h2 className="flex justify-center items-center gap-2">
              Phone: <span>{userdetails.contactNo}</span>
            </h2>
          </div>
        )}

        {/* Bid History List */}
        <div className="mt-8">
          {/* Displaying Filtered Bids */}
          {filteredBids && filteredBids.length > 0 ? (
            filteredBids.map((bid, index) => (
              <div key={index}>
                <UserHistoryCard
                  auctionId={bid.auction.id}
                  brand={bid.auction.brand}
                  model={bid.auction.model}
                  gearType={bid.auction.gearType}
                  color={bid.auction.color}
                  kilometer={bid.auction.kilometer}
                  yearModel={bid.auction.yearModel}
                  operatingType={bid.auction.operatingType}
                  cylinderVolume={bid.auction.cylinderVolume}
                  fuel={bid.auction.fuel}
                  effect={bid.auction.effect}
                  carRegistrationNo={bid.auction.carRegistrationNo}
                  city={bid.auction.place}
                  status={bid.auction.status}
                  initialBid={bid.auction.topBid}
                  images={
                    bid.auction.images?.length > 0
                      ? bid.auction.images
                      : [
                          "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg",
                        ]
                  }
                  auctionStartDate={bid.auction.createdAt}
                  auctionDurationDays={parseInt(bid.auction.auctionTime)}
                  adminName={bid.auction.adminName}
                  approvalStatus={bid.auction.approvalStatus}
                  userBid = {bid.bidAmount}
                />
              </div>
            ))
          ) : (
            <div className="p-3 text-gray-500 text-sm">Ingen bud funnet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BidHistory;
